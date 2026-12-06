<div align="center">

# Karan Goyal · Portfolio

**A liquid-glass personal portfolio with night and light modes and a living neural-network home page.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](#built-with)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](#built-with)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](#built-with)
[![Firebase](https://img.shields.io/badge/Firebase-optional-FFCA28?logo=firebase&logoColor=black)](#optional-backend)
[![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222?logo=github&logoColor=white)](#deploy-to-github-pages)

**[View the live site](https://yourusername.github.io)**

</div>

<!-- Tip: take a screenshot of the site, save it as screenshot.png in this repo, and add this line:
![Portfolio preview](screenshot.png) -->

---

## About

I'm a B.Tech student specializing in Artificial Intelligence and Machine Learning at M.S. Ramaiah University of Applied Sciences, Bengaluru. This portfolio shows my projects, certificates and badges, and the tools I work with.

The whole site is **one self-contained HTML file** (my photo is embedded in it), so it loads fast and can be hosted anywhere for free.

## Highlights

- **Neural-network home page.** Glowing nodes drift slowly on a canvas, signals travel along the connections, and nearby nodes lean toward your cursor. It pauses when it's off screen.
- **Night and light modes.** A black liquid-glass design by default, with a toggle in the top bar that switches to a light version. Your choice is remembered on your device.
- **Liquid-glass design.** Frosted, translucent panels with bright edges and soft highlights over faint colour glows.
- **Journey carousel.** A curved 3D strip of cards that tells the story of my B.Tech path, with drag, swipe, arrow keys and autoplay.
- **Projects.** Stacked glass cards that open on click.
- **Certificates and badges.** Two separate looping carousels, one for certificates and one for badges, each with its own count and verify links.
- **Tools.** Skill chips that spawn small stickers as you move your cursor over the section.
- **Contact.** E-Mail and Contact buttons that reveal my details with a copy button, plus a "Connect with me" form (name, phone, email, purpose, message).
- **Scroll animations.** Elements pop in as you scroll, with the strength depending on scroll speed, and gently react to the cursor.
- **Responsive and accessible.** Works on phones and desktops, supports keyboard navigation, and respects "reduce motion".

## Sections

| Section | What it shows |
|---|---|
| Home | Name, short intro, quick stats and a link to my LinkedIn |
| Origin story | Photo and a carousel of my journey so far |
| Projects | HookBreak (multilingual scam shield), BunkMate, SIH26168 Vehicle AI, SMART TAPE V2.1, Binance Trading Bot, NayePankh Foundation AI Strategy |
| Certificates | Completion certificates from Infosys Springboard, AWS, HP LIFE and WsCube Tech |
| Badges | Badges from Claude Academy, IBM SkillsBuild and Google Cloud |
| Tools | Python, C, C++, React, Tailwind CSS, Framer Motion, Firebase, HTML, CSS, JavaScript |
| Contact | Email, phone, LinkedIn and a message form |

## Built with

- **HTML5** for the page structure
- **CSS3** for the glass effects (`backdrop-filter`), 3D transforms, gradients and animations
- **Vanilla JavaScript** for the carousels, the canvas network, scroll effects and the contact form
- **Google Fonts**: Archivo and Caveat Brush
- **Firebase** (optional) for the contact-form backend and content management

No frameworks, no build step, and no dependencies to install.

## Project structure

```
.
├── index.html        # the whole portfolio
├── admin.html        # optional: private page to manage content (needs the backend)
├── backend/          # optional: Firebase API (Cloud Functions, Firestore rules)
└── README.md
```

## Run it locally

1. Download or clone the repository.
2. Open `index.html` in any modern browser.

That's all. No server is needed.

```bash
git clone https://github.com/yourusername/yourusername.github.io.git
cd yourusername.github.io
# then open index.html in your browser
```

## Deploy to GitHub Pages

1. Create a **public** repository named `yourusername.github.io`.
2. Upload `index.html` (the file must have exactly this name).
3. Go to **Settings, then Pages**. Under **Build and deployment** choose **Deploy from a branch**, then branch **main** and folder **/ (root)**, and click **Save**.
4. After a minute or two the site is live at `https://yourusername.github.io`.

## Customize it

Everything you'd normally change sits at the top of the `<script>` block in `index.html`.

| What | Where to change it |
|---|---|
| Email, phone, LinkedIn, GitHub links | the `CONFIG` object |
| Certificates and badges | the `certificates` list. Set `type` to `'Certificate'` or `'Badge'` and the item goes to the right carousel |
| Projects | the `projects` list |
| Journey cards | the `stations` list |
| Tool chips | the `stack` list |
| Top-bar jokes | the `quips` list |
| Hero numbers (for example "97+ connections on LinkedIn") | the `hstats` block in the home section |

To add a certificate, copy one line in the `certificates` list and edit it:

```js
{type:'Certificate', title:'Course name', issuer:'Issuer', date:'Oct 2026', link:'https://...'},
```

## Contact form

The form works in three modes:

1. **Default:** opens the visitor's email app with the message pre-filled. No setup needed.
2. **Formspree:** paste your Formspree link into `FORM_ENDPOINT` to receive messages by email.
3. **Firebase backend:** paste your API address into `API_BASE` to save messages in a database and get an email alert (see below).

## Optional backend

The `backend/` folder holds a small Firebase API that does the following:

- saves contact messages and emails me, with spam protection and rate limiting
- serves my projects and certificates as public JSON, so other websites can use them
- keeps an anonymous visit counter
- lets only my Google account edit content, through `admin.html`

| Endpoint | Purpose |
|---|---|
| `GET /v1/projects` | list of projects |
| `GET /v1/certificates` | list of certificates and badges |
| `GET /v1/profile` | public profile details |
| `POST /v1/contact` | receives the contact form |
| `POST /v1/visit` | anonymous visit counter |

Full setup steps are in `backend/README.md`. Cloud Functions need Firebase's pay-as-you-go plan, which keeps a free allowance. Set a budget alert before deploying.

## Browser support

Best in current versions of Chrome, Edge, Safari and Firefox. Browsers without `backdrop-filter` show solid panels instead of frosted glass, and visitors with "reduce motion" turned on get a still version of the animations.

## Connect with me

- **LinkedIn:** [karan-goyal](https://www.linkedin.com/in/karan-goyal-573b35383/)
- **Contact form:** use the "Connect with me" form on the site

---

<div align="center">

© 2026 Karan Goyal. All rights reserved.

</div>
