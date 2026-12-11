"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { useReveal } from "@/lib/reveal";
import type { Content, Lang } from "@/lib/content";

export default function About({ c, lang }: { c: Content["about"]; lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.fromTo(".about__photo img", { scale: 1.25 }, { scale: 1.04, ease: "none", scrollTrigger: { trigger: ".about__photo", start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root },
  );

  const ring = `${c.place} · ${lang === "fr" ? "DISPONIBLE 2027" : "AVAILABLE 2027"} · FREELANCE · PFE · `;

  return (
    <section className="about" id="about" ref={root}>
      <div className="about__side">
        <div className="about__photo" data-fade>
          <span className="about__img">
            <Image src="/media/portrait.jpg" alt="Oussema Hafsi" width={900} height={900} sizes="(max-width: 900px) 70vw, 30vw" />
          </span>
          <svg className="about__ring" viewBox="0 0 200 200" aria-hidden>
            <defs>
              <path id="ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text>
              <textPath href="#ring" textLength="508" lengthAdjust="spacing">
                {ring.toUpperCase()}
              </textPath>
            </text>
          </svg>
        </div>
        <div className="about__now" data-fade>
          <p className="mono">
            <span className="pulse" aria-hidden /> {c.nowLabel}
          </p>
          <p>{c.now}</p>
          <div className="about__cv">
            <a className="btn btn--ink btn--sm" href="/cv/Oussema_Hafsi_CV_EN.pdf" target="_blank" rel="noreferrer">
              CV · EN ↓
            </a>
            <a className="btn btn--line btn--sm" href="/cv/Oussema_Hafsi_CV_FR.pdf" target="_blank" rel="noreferrer">
              CV · FR ↓
            </a>
          </div>
        </div>
      </div>

      <div className="about__main">
        <p className="label mono">(04) {c.label}</p>
        <h2 className="h2" data-split>
          {c.title}
        </h2>
        <div className="about__bio">
          {c.bio.map((b, i) => (
            <p key={i} data-fade>
              {b}
            </p>
          ))}
        </div>

        <div className="about__grid">
          <section className="about__block" data-fade>
            <h3 className="mono">{c.expLabel}</h3>
            <ol className="timeline">
              {c.experience.map((e) => (
                <li key={e.role + e.when}>
                  <span className="timeline__when mono">{e.when}</span>
                  <div>
                    <p className="timeline__role">{e.role}</p>
                    <p className="timeline__org">{e.org}</p>
                    {e.text && <p className="timeline__text">{e.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="about__block" data-fade>
            <h3 className="mono">{c.awardsLabel}</h3>
            <ul className="awards">
              {c.awards.map((a, i) => (
                <li key={a.title}>
                  <span className="awards__icon" aria-hidden>
                    {i === 0 ? "①" : i === 1 ? "④" : i === 2 ? "☁" : "⏱"}
                  </span>
                  <div>
                    <p>{a.title}</p>
                    <p className="mono">{a.meta}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="mono about__tools-title">{c.toolsLabel}</h3>
            <dl className="tools">
              {c.tools.map((g) => (
                <div key={g.group}>
                  <dt className="mono">{g.group}</dt>
                  <dd>
                    {g.items.map((it) => (
                      <span key={it}>{it}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="mono about__tools-title">{c.langsLabel}</h3>
            <p className="about__langs">{c.langs}</p>
          </section>
        </div>
      </div>
    </section>
  );
}
