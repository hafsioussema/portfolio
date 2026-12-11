"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { Content, Lang } from "@/lib/content";
import { useLenis } from "./SmoothScroll";
import Magnetic from "./Magnetic";

type ViewTransitionDoc = Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };

export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 64 64" aria-hidden>
      <circle cx="23" cy="32" r="11" fill="none" stroke="currentColor" strokeWidth="6" />
      <path d="M40 18v28M40 32h12M52 18v28" fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export default function Nav({ lang, c }: { lang: Lang; c: Content["nav"] }) {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const other: Lang = lang === "fr" ? "en" : "fr";

  // Hide on scroll down, show on scroll up; solid background once past the top.
  useGSAP(() => {
    const el = ref.current!;
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        el.classList.toggle("is-solid", self.scroll() > 40);
        if (self.scroll() < 120) return el.classList.remove("is-hidden");
        el.classList.toggle("is-hidden", self.direction === 1);
      },
    });
    gsap.from(el, { yPercent: -100, autoAlpha: 0, duration: 1, ease: "expo.out", delay: 0.2, clearProps: "transform,opacity,visibility" });
  });

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.classList.toggle("menu-open", open);
  }, [open, lenis]);

  const toggleTheme = (e: React.MouseEvent) => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };
    const doc = document as ViewTransitionDoc;
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    root.style.setProperty("--vt-x", `${e.clientX}px`);
    root.style.setProperty("--vt-y", `${e.clientY}px`);
    doc.startViewTransition(apply);
  };

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -20, duration: 1.4 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="nav" ref={ref}>
        <a className="nav__brand" href={`/${lang}`} onClick={go("top")} aria-label="Oussema Hafsi">
          <Logo />
          <span>Oussema Hafsi</span>
        </a>
        <nav className="nav__links" aria-label="Main">
          {c.links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav__tools">
          <a className="nav__lang mono" href={`/${other}`} aria-label={c.lang} hrefLang={other} lang={other}>
            <span className={lang === "en" ? "is-on" : ""}>EN</span>
            <span className={lang === "fr" ? "is-on" : ""}>FR</span>
          </a>
          <button className="nav__theme" onClick={toggleTheme} aria-label={c.theme} data-cursor="">
            <svg viewBox="0 0 24 24" aria-hidden>
              <circle className="sun" cx="12" cy="12" r="4.5" />
              <g className="rays">
                {Array.from({ length: 8 }, (_, i) => (
                  <line key={i} x1="12" y1="2.2" x2="12" y2="4.6" transform={`rotate(${i * 45} 12 12)`} />
                ))}
              </g>
              <path className="moon" d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
            </svg>
          </button>
          <Magnetic>
            <a className="btn btn--accent btn--sm nav__cta" href="#contact" onClick={go("contact")}>
              {c.cta}
            </a>
          </Magnetic>
          <button className="nav__burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? c.close : c.menu}>
            <i />
            <i />
          </button>
        </div>
      </header>

      <div className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav>
          {[...c.links, { id: "contact", label: "Contact" }].map((l, i) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : "0s" }} tabIndex={open ? 0 : -1}>
              <span className="mono">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="menu__lang mono" href={`/${other}`} tabIndex={open ? 0 : -1}>
          {c.lang} ↗
        </a>
      </div>
    </>
  );
}
