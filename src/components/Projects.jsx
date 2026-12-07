import Reveal from './Reveal';
import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import edusync from '../images/edusync.webp';
import mizan from '../images/mizan.webp';
import buckserve from '../images/buckserve.webp';
import spyro from '../images/spyro.webp';
import sniphub from '../images/p2.webp';
import pandas from '../images/pandas.webp';
import nftMarket from '../images/p3.webp';
import bounties from '../images/bounties.webp';

// Add a real URL to liveLink or codeLink and its button appears on the card.
const projects = [
  {
    title: 'EduSync Pro',
    description:
      'School management system, live as a demo for schools in Turkey and Pakistan. Role-based portals for admins, principals, teachers and students, with period-wise attendance, timetables with clash checks, homework, fees with printable receipts, salaries and expenses.',
    techStack: 'React, Redux Toolkit, Tailwind CSS, Node.js, Express, MongoDB, Cloudinary',
    image: edusync,
    liveLink: 'https://edusync-pro-school.netlify.app',
    codeLink: '',
    demo: {
      password: 'Demo@1234',
      logins: [
        ['Admin', 'admin@edusync.demo'],
        ['Teacher', 'teacher@edusync.demo'],
        ['Student', 'student@edusync.demo'],
      ],
      note: 'Also: principal@, coordinator@, finance@ and counselor@edusync.demo',
    },
  },
  {
    title: 'Mizan',
    description:
      'Tracks gold, silver, crypto and US stock trades: profit and loss after fees, price alerts, buy/hold/sell signals with the reasons in plain words, expert forecasts and a market calendar. Multi-user and multi-language.',
    techStack: 'React, Node.js, Express, MongoDB',
    image: mizan,
    liveLink: 'https://mizan-tracker.netlify.app',
    codeLink: '',
  },
  {
    title: 'BuckServe',
    description:
      'Website for BuckServe, my software studio: services, case studies, blog and contact, with animated illustrations.',
    techStack: 'React, Tailwind CSS',
    image: buckserve,
    liveLink: 'https://www.buckserve.com',
    codeLink: '',
  },
  {
    title: 'SPYRO Gym',
    description:
      'Gym website with classes, trainers, gallery and a free-trial call to action. Responsive and built from reusable sections.',
    techStack: 'React, Tailwind CSS',
    image: spyro,
    liveLink: 'https://spyrogym.vercel.app',
    codeLink: '',
  },
  {
    title: 'SnipHub',
    description:
      'NFT portfolio dashboard with login, collection pages, target price alerts and a watchlist.',
    techStack: 'React, JavaScript, Sass',
    image: sniphub,
    liveLink: 'https://snipehub.netlify.app',
    codeLink: '',
  },
  {
    title: 'The Pandas Society',
    description:
      'Landing page for a 10,000-piece NFT collection: animated hero, utilities roadmap with status badges, team and whitelist sections. Images optimised to WebP, about 0.5 MB in total.',
    techStack: 'React, Framer Motion, CSS',
    image: pandas,
    liveLink: 'https://pandas-nft.vercel.app',
    codeLink: 'https://github.com/zaryabkhan864/Pandas_NFT',
  },
  {
    title: 'DAOHelper Bounties',
    description:
      'Kanban board for DAO bounties. Drag cards between stages with a drop placeholder, or move them with buttons on phones and keyboards. Live reward totals, new bounties, and the board is saved in the browser.',
    techStack: 'React, JavaScript, CSS',
    image: bounties,
    liveLink: 'https://daohelper-bounties.netlify.app',
    codeLink: 'https://github.com/zaryabkhan864/Bounties-',
  },
  {
    title: 'NFT Market',
    description:
      'Marketplace landing page with a draggable live-auction carousel and ticking countdowns, filterable listings, scroll-driven animations, animated counters and an auto-scrolling top sellers list.',
    techStack: 'React, Framer Motion, CSS',
    image: nftMarket,
    liveLink: 'https://nft-market-landing.netlify.app',
    codeLink: '',
  },
];

const Projects = () => (
  <section id="projects" className="px-4 3xl:px-6 py-16 3xl:py-24">
    <div className="max-w-6xl mx-auto">
      <Reveal as="h2" className="text-2xl 3xl:text-3xl font-extrabold tracking-tight text-text">Projects</Reveal>
      <div className="mt-8 grid gap-6 3xl:grid-cols-2 5xl:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 120} className="h-full">
          <article className="group h-full flex flex-col rounded-md border border-line bg-panel overflow-hidden hover:border-accent transition-colors duration-200">
            <div className="overflow-hidden border-b border-line">
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              width="1000"
              height="500"
              className="w-full aspect-[2/1] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
            </div>
            <div className="flex flex-col flex-1 p-6">
              <h3 className="text-lg font-bold text-text">{project.title}</h3>
              <p className="mt-2 text-muted leading-relaxed flex-1">{project.description}</p>
              <p className="mt-4 text-sm text-text/80">{project.techStack}</p>
              {project.demo && (
                <div className="mt-4 rounded-md border border-line bg-ink/60 p-3 text-sm">
                  <p className="font-semibold text-text">Try the demo</p>
                  <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                    {project.demo.logins.map(([role, email]) => (
                      <React.Fragment key={email}>
                        <dt className="text-muted">{role}</dt>
                        <dd className="font-mono text-[13px] text-text break-all">{email}</dd>
                      </React.Fragment>
                    ))}
                    <dt className="text-muted">Password</dt>
                    <dd className="font-mono text-[13px] text-text">{project.demo.password}</dd>
                  </dl>
                  <p className="mt-2 text-xs text-muted">{project.demo.note}</p>
                </div>
              )}
              {(project.liveLink || project.codeLink) && (
                <div className="mt-4 pt-4 border-t border-line flex gap-5 text-sm font-semibold">
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:underline">
                      <FaExternalLinkAlt size={12} aria-hidden="true" /> Open live site
                    </a>
                  )}
                  {project.codeLink && (
                    <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:underline">
                      <FaGithub size={14} aria-hidden="true" /> Code
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
