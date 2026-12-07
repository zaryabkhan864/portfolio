import React from 'react';
import { Link } from 'react-router-dom';
import profile from '../images/profile.webp';

// Things I am doing right now. Keep this list short and true.
const now = [
  { what: 'Teaching IT and running IT support', where: 'Gokkusagi International School, Istanbul' },
  { what: 'Building EduSync Pro', where: 'School management system, live as a demo' },
  { what: 'Learning Angular and RxJS', where: 'For my next frontend role' },
];

const Banner = ({ title }) => {
  if (title) {
    return (
      <section className="pt-24 pb-8 px-4 3xl:px-6 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <p className="text-muted">Zaryab Khan</p>
          <h1 className="mt-1 text-3xl 3xl:text-4xl font-extrabold tracking-tight text-text">{title}</h1>
        </div>
      </section>
    );
  }

  return (
    <section id="home" className="pt-24 pb-14 3xl:pt-32 3xl:pb-20 px-4 3xl:px-6 border-b border-line">
      <div className="fade-up max-w-6xl mx-auto grid gap-10 5xl:grid-cols-[1fr_17rem] items-start">
        <div>
          <p className="text-muted">Istanbul, Turkey</p>
          <h1 className="mt-3 text-4xl 3xl:text-5xl 6xl:text-[3.6rem] font-extrabold tracking-tight leading-[1.05] text-text max-w-[18ch]">
            Hi, I'm Zaryab. I build web apps with React and Node.js.
          </h1>
          <p className="mt-6 text-lg text-muted max-w-[54ch] leading-relaxed">
            I take a design and turn it into a fast, responsive interface, then wire it up to a real
            back end. Years of testing hospital software taught me to check the small things before
            anyone else has to.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/Muhammad_Zaryab_Khan_CV.pdf"
              download
              className="inline-flex items-center px-5 py-3 rounded bg-accent text-ink font-semibold hover:bg-[#17318A] transition-colors"
            >
              Download CV
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center px-5 py-3 rounded border border-text/25 text-text font-semibold hover:border-accent hover:text-accent transition-colors"
            >
              Get in touch
            </Link>
          </div>

          <div className="mt-12 max-w-[40rem]">
            <h2 className="text-sm font-semibold text-muted font-manrope">Right now</h2>
            <ul className="mt-3 border-t border-line">
              {now.map((item) => (
                <li key={item.what} className="py-3 border-b border-line grid gap-0.5 3xl:grid-cols-[17rem_1fr] 3xl:gap-4">
                  <span className="font-semibold text-text">{item.what}</span>
                  <span className="text-muted">{item.where}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <figure className="hidden 5xl:block">
          <img
            src={profile}
            alt="Muhammad Zaryab Khan"
            width="272"
            height="272"
            className="w-full aspect-square object-cover rounded border border-line"
          />
          <figcaption className="mt-3 text-sm text-muted">
            MSc Computer Engineering, Altınbaş University
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Banner;
