const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret, defineString } = require('firebase-functions/params');
const admin = require('firebase-admin');
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const crypto = require('crypto');

admin.initializeApp();
const db = admin.firestore();
const { FieldValue, Timestamp } = admin.firestore;

const GMAIL_APP_PASSWORD = defineSecret('GMAIL_APP_PASSWORD');
const OWNER_EMAIL = defineString('OWNER_EMAIL');
const ALLOWED_ORIGINS = defineString('ALLOWED_ORIGINS'); // comma-separated sites allowed to POST the form

const PURPOSES = ['Project or collaboration', 'Internship or job opportunity', 'Freelance work', 'Event or hackathon', 'Just saying hi', 'Something else'];
const oneLine = (v, n) => String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').trim().slice(0, n);
const origins = () => ALLOWED_ORIGINS.value().split(',').map(s => s.trim().replace(/\/$/, '')).filter(Boolean);
const hash = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 40);
const wrap = fn => (req, res) => fn(req, res).catch(e => { console.error(e); res.status(500).json({ error: 'server' }); });

// Per-visitor rate limit stored in Firestore (IPs are hashed, never saved raw).
async function allow(kind, ip, limit, secs) {
  const w = Math.floor(Date.now() / 1000 / secs);
  const ref = db.collection('ratelimits').doc(kind + '_' + hash(ip + '|' + w));
  await ref.set({ n: FieldValue.increment(1), expireAt: Timestamp.fromMillis(Date.now() + secs * 2000) }, { merge: true });
  return (await ref.get()).data().n <= limit;
}

const app = express();
app.set('trust proxy', true);
app.use(express.json({ limit: '20kb' }));

const openCors = cors({ origin: '*', methods: ['GET'], maxAge: 600 });
const formCors = cors({ origin: (o, cb) => cb(null, !o || origins().includes(o)), methods: ['POST'], maxAge: 600 });

// ---- Public read-only API (any website can call these) ----
const publicList = col => wrap(async (_req, res) => {
  const snap = await db.collection(col).orderBy('order').get();
  res.set('Cache-Control', 'public, max-age=300, s-maxage=600');
  res.json(snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(x => x.visible !== false).map(({ visible, ...x }) => x));
});
app.get('/v1/projects', openCors, publicList('projects'));
app.get('/v1/certificates', openCors, publicList('certificates'));
app.get('/v1/profile', openCors, wrap(async (_req, res) => {
  const d = await db.doc('site/profile').get();
  res.set('Cache-Control', 'public, max-age=300, s-maxage=600');
  res.json(d.exists ? d.data() : {});
}));
app.get('/v1/health', openCors, (_req, res) => res.json({ ok: true }));

// ---- Contact form ----
app.options('/v1/contact', formCors);
app.post('/v1/contact', formCors, wrap(async (req, res) => {
  const o = req.get('origin');
  if (o && !origins().includes(o)) return res.status(403).json({ error: 'origin' });
  const b = req.body || {};
  if (b._gotcha) return res.json({ ok: true }); // bots fill the hidden field: pretend success
  const m = {
    name: oneLine(b.name, 80), phone: oneLine(b.phone, 25), email: oneLine(b.email, 120),
    purpose: oneLine(b.purpose, 60), message: String(b.message || '').trim().slice(0, 2000),
  };
  const ok = m.name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email) && /^[+\d][\d\s()-]{6,}$/.test(m.phone) && PURPOSES.includes(m.purpose);
  if (!ok) return res.status(400).json({ error: 'invalid' });
  if (!(await allow('c', req.ip || '', 5, 3600))) return res.status(429).json({ error: 'slow down' });
  await db.collection('messages').add({ ...m, status: 'new', createdAt: FieldValue.serverTimestamp() });
  try {
    const t = nodemailer.createTransport({ service: 'gmail', auth: { user: OWNER_EMAIL.value(), pass: GMAIL_APP_PASSWORD.value() } });
    await t.sendMail({
      from: `Portfolio <${OWNER_EMAIL.value()}>`, to: OWNER_EMAIL.value(), replyTo: m.email,
      subject: `Portfolio: ${m.purpose} from ${m.name}`,
      text: `Name: ${m.name}\nPhone: ${m.phone}\nEmail: ${m.email}\nPurpose: ${m.purpose}\n\n${m.message || '(no message)'}`,
    });
  } catch (e) { console.error('mail failed', e); } // the message is saved either way
  res.json({ ok: true });
}));

// ---- Anonymous visit counter (no personal data) ----
app.options('/v1/visit', formCors);
app.post('/v1/visit', formCors, wrap(async (req, res) => {
  if (await allow('v', req.ip || '', 40, 3600)) {
    await db.doc('stats/' + new Date().toISOString().slice(0, 10)).set({ views: FieldValue.increment(1) }, { merge: true });
  }
  res.json({ ok: true });
}));

exports.api = onRequest({ region: 'asia-south1', secrets: [GMAIL_APP_PASSWORD], maxInstances: 5, memory: '256MiB' }, app);
