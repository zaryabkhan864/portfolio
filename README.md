<div align="center">
  <h1>Zaryab Khan · Portfolio</h1>
  <p>My personal site: who I am, where I have worked, and the projects I have built, each with a live link.</p>
  <p><a href="https://portfolio-zaryabkhan864s-projects.vercel.app"><b>Visit the site</b></a></p>
  <p>
    <img alt="React" src="https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=black" />
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss" />
    <img alt="Vercel" src="https://img.shields.io/badge/deployed_on-Vercel-black?logo=vercel" />
  </p>
</div>

![Home page](docs/home.jpg)

## What is on the site

- **Home**: a short intro, what I am working on right now and a link to download my CV.
- **About and experience**: my roles at Gokkusagi International School, freelance web work, Digiteaz and Tabba Heart Institute.
- **Skills** grouped by front end, back end and tools.
- **Projects**: eight live apps, from a school management system to a gold and silver tracker, each with a screenshot and links.
- **Contact** form and links to GitHub and LinkedIn.

## Projects shown

| Project | Stack | Live |
|---|---|---|
| EduSync Pro, school management system | React, Redux Toolkit, Node.js, MongoDB | [edusync-pro-school.netlify.app](https://edusync-pro-school.netlify.app) |
| Mizan, gold/silver/crypto/stock tracker | React, Node.js, MongoDB | [mizan-tracker.netlify.app](https://mizan-tracker.netlify.app) |
| BuckServe, studio website | React, Tailwind CSS | [buckserve.com](https://www.buckserve.com) |
| SPYRO Gym | React, Tailwind CSS | [spyrogym.vercel.app](https://spyrogym.vercel.app) |
| SnipHub, NFT dashboard | React, Sass | [snipehub.netlify.app](https://snipehub.netlify.app) |
| The Pandas Society | React, Framer Motion | [pandas-nft.vercel.app](https://pandas-nft.vercel.app) · [code](https://github.com/zaryabkhan864/Pandas_NFT) |
| DAOHelper Bounties | React | [daohelper-bounties.netlify.app](https://daohelper-bounties.netlify.app) · [code](https://github.com/zaryabkhan864/Bounties-) |
| NFT Market | React, Framer Motion | [nft-market-landing.netlify.app](https://nft-market-landing.netlify.app) |

![Projects section](docs/projects.jpg)

## Design notes

- A light, calm palette (off-white background, Iznik blue accent) with Bricolage Grotesque headings and IBM Plex Sans body text.
- Short reveal animations on scroll that respect the visitor's “reduce motion” setting.
- Images are WebP at 2:1, lazy-loaded, with fixed width and height so the page does not jump while loading.

<p align="center"><img src="docs/mobile.jpg" width="300" alt="Mobile view" /></p>

## Run locally

```bash
git clone https://github.com/zaryabkhan864/portfolio.git
cd portfolio
npm install
npm start          # http://localhost:3000
```

Pushing to `main` deploys to Vercel automatically.

## Structure

```
src/
├── components/    # Navbar, Banner, AboutMe, Tech, Projects, Certificates, Contact, Footer, Reveal
├── images/        # WebP screenshots and profile photo
└── index.css      # Tailwind layers and animation helpers
public/
└── Muhammad_Zaryab_Khan_CV.pdf
```
