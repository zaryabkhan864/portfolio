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
import handy from '../images/handy.webp';

// Add a real URL to liveLink or codeLink and its button appears on the card.
const projects = [
  {
    title: 'EduSync Pro',
    description:
      'School management system, live as a demo for schools in Turkey and Pakistan. Role-based portals for admins, principals, teachers and students, with period-wise attendance, timetables with clash checks, homework, fees with printable receipts, salaries and expenses.',
    techStack: 'React, Redux Toolkit, Tailwind CSS, Node.js, Express, MongoDB, Cloudinary',
    image: edusync,
    liveLink: 'https://gokkusagi-school.onrender.com',
    codeLink: '',
  },
  {
    title: 'Mizan',
    description:
      'Tracks gold, silver, crypto and US stock trades: profit and loss after fees, price alerts, buy/hold/sell signals with the reasons in plain words, expert forecasts and a market calendar. Multi-user and multi-language.',
    techStack: 'React, Node.js, Express, MongoDB',
    image: mizan,
    liveLink: 'https://gold-silver-tracker-upx1.onrender.com',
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
      'Animated landing page for an NFT collection, with about, utilities, team and whitelist sections.',
    techStack: 'React, Bootstrap, Framer Motion, AOS',
    image: pandas,
    liveLink: 'https://pandas-nft.vercel.app',
    codeLink: 'https://github.com/zaryabkhan864/Pandas_NFT',
  },
  {
    title: 'NFT Market',
    description:
      'Landing page for an NFT marketplace with floating artwork, auctions, roadmap and community sections.',
    techStack: 'React, Bootstrap 5',
    image: nftMarket,
    liveLink: 'https://splendid-meringue-6293b2.netlify.app',
    codeLink: '',
  },
  {
    title: 'Handy',
    description:
      'Landing page for a digital product agency, with services, projects and team sections.',
    techStack: 'React, Bootstrap 5',
    image: handy,
    liveLink: 'https://handy-hacettepe-univeristy.netlify.app',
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
