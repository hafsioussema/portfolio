"use client";

import { useCallback, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { Content } from "@/lib/content";
import { site } from "@/lib/content";
import Showcase from "./Showcase";
import CaseStudy from "./CaseStudy";
import { Arrow } from "./Hero";

// Desktop: the section pins and the projects slide past horizontally while the room changes colour.
// Mobile and reduced motion: a plain vertical stack, each project in its own colour.
export default function Work({ c }: { c: Content["work"] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const projects = c.projects;
  const n = projects.length;
  const close = useCallback(() => setOpen(null), []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)", () => {
        const section = root.current!;
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.7,
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => section.style.setProperty("--progress", self.progress.toFixed(4)),
          },
        });

        gsap.utils.toArray<HTMLElement>(".panel", el).forEach((panel) => {
          const tint = panel.dataset.tint!;
          const accent = panel.dataset.accent!;
          ScrollTrigger.create({
            trigger: panel,
            containerAnimation: tween,
            start: "left 55%",
            end: "right 55%",
            onToggle: (self) => {
              if (self.isActive) gsap.to(section, { "--stage": tint, "--pa": accent, duration: 0.9, ease: "power2.out" });
            },
          });
          const bits = panel.querySelectorAll(".panel__info > *");
          if (bits.length)
            gsap.from(bits, {
              x: 80,
              autoAlpha: 0,
              stagger: 0.05,
              duration: 1,
              ease: "expo.out",
              scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 75%", toggleActions: "play none none reverse" },
            });
          const show = panel.querySelector(".panel__show");
          if (show)
            gsap.fromTo(show, { xPercent: 7 }, { xPercent: -3, ease: "none", scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
      });
    },
    { scope: root },
  );

  const active = projects.find((p) => p.slug === open);

  return (
    <section className="work" id="work" ref={root} style={{ "--stage": projects[0].tint, "--pa": projects[0].accent } as React.CSSProperties}>
      <div className="work__progress" aria-hidden />
      <div className="work__track" ref={track}>
        <article className="panel panel--intro" data-tint={projects[0].tint} data-accent={projects[0].accent}>
          <p className="label mono">(01) {c.label}</p>
          <h2 className="work__title">{c.title}</h2>
          <p className="work__hint">{c.hint}</p>
          <p className="work__scroll mono">
            {c.scrollHint} <Arrow />
          </p>
          <ol className="work__index mono">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {p.name}
                <em>{p.tag}</em>
              </li>
            ))}
          </ol>
        </article>

        {projects.map((p, i) => (
          <article
            className={`panel panel--project is-${p.layout}`}
            key={p.slug}
            id={`project-${p.slug}`}
            data-tint={p.tint}
            data-accent={p.accent}
            style={{ "--tint": p.tint, "--pa": p.accent } as React.CSSProperties}
          >
            <div className="panel__info">
              <p className="panel__meta mono">
                <span>
                  {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                </span>
                <span>{p.tag}</span>
                <span>{p.year}</span>
              </p>
              <h3 className="panel__name">{p.name}</h3>
              {p.award && <p className="panel__award mono">★ {p.award}</p>}
              <p className="panel__pitch">{p.pitch}</p>
              <ul className="panel__hl">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <ul className="chips chips--dark">
                {p.stack.slice(0, 8).map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="panel__team mono">{p.team}</p>
              <div className="panel__actions">
                <button className="btn btn--pa" onClick={() => setOpen(p.slug)} data-cursor="Open">
                  {c.caseStudy} <Arrow />
                </button>
                {p.url ? (
                  <a className="btn btn--glass" href={p.url} target="_blank" rel="noreferrer">
                    {p.links[0].label} ↗
                  </a>
                ) : (
                  <a className="btn btn--glass" href={p.links[0].href} target="_blank" rel="noreferrer">
                    {c.code} ↗
                  </a>
                )}
              </div>
            </div>
            <div className="panel__show">
              <Showcase p={p} />
            </div>
          </article>
        ))}

        <article className="panel panel--also" data-tint="#24160d" data-accent="#ff8a4c" style={{ "--tint": "#24160d", "--pa": "#ff8a4c" } as React.CSSProperties}>
          <p className="label mono">{c.also.label}</p>
          <h3 className="panel__name">{c.also.name}</h3>
          <p className="mono panel__award">{c.also.tag}</p>
          <p className="panel__pitch">{c.also.text}</p>
          <ul className="chips chips--dark">
            {c.also.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="panel__actions">
            {c.also.links.map((l) => (
              <a key={l.href} className="btn btn--glass" href={l.href} target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ))}
          </div>
          <a className="also__more" href={site.github} target="_blank" rel="noreferrer" data-cursor="GitHub">
            <span>{c.also.more}</span>
            <Arrow />
          </a>
        </article>
      </div>

      <CaseStudy p={active} c={c} onClose={close} />
    </section>
  );
}
