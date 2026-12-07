import React from 'react';
import { Link } from 'react-router-dom';
import profile from '../images/profile-cutout.webp';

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
      <div className="fade-up max-w-6xl mx-auto grid gap-12 5xl:grid-cols-[1fr_19rem] items-center">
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

        <figure className="order-first 5xl:order-none w-48 3xl:w-60 5xl:w-full mx-auto 5xl:mx-0">
          <div className="relative">
            {/* offset outline behind the card */}
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border-2 border-accent/70" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-gradient-to-b from-[#E4EAFB] via-[#CBD7F6] to-[#9FB4EC] shadow-[0_24px_50px_-28px_rgba(31,63,168,0.6)]">
              <div aria-hidden="true" className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/45" />
              <div aria-hidden="true" className="absolute -left-10 bottom-16 h-28 w-28 rounded-full border-[10px] border-white/30" />
              <img
                src={profile}
                alt="Muhammad Zaryab Khan"
                width="998"
                height="998"
                className="absolute bottom-0 left-1/2 w-[112%] max-w-none -translate-x-1/2 select-none"
                draggable="false"
              />
            </div>
            <span className="absolute left-4 -bottom-4 inline-flex items-center gap-2 rounded-full bg-panel px-3 py-1.5 text-xs font-semibold text-text shadow-md ring-1 ring-line">
              <span className="h-2 w-2 rounded-full bg-pass" />
              Open to frontend roles
            </span>
          </div>
          <figcaption className="mt-9 text-sm text-muted text-center 5xl:text-left">
            MSc Computer Engineering, Altınbaş University
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Banner;
