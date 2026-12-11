"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { site, type Content } from "@/lib/content";
import { useLenis } from "./SmoothScroll";

export default function Footer({ c }: { c: Content["footer"] }) {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: site.timezone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from(".footer__word span", {
        yPercent: 100,
        stagger: 0.035,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".footer__word", start: "top 95%", once: true },
      });
    },
    { scope: root },
  );

  const top = () => (lenis ? lenis.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <footer className="footer" ref={root}>
      <div className="footer__row">
        <p className="mono">
          {c.local} · <b suppressHydrationWarning>{time || "--:--:--"}</b>
        </p>
        <nav className="footer__links mono">
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
          <button onClick={top}>{c.top} ↑</button>
        </nav>
      </div>
      <p className="footer__word" aria-label={site.name}>
        {"Oussema Hafsi".split("").map((ch, i) => (
          <span key={i} aria-hidden>
            {ch === " " ? " " : ch}
          </span>
        ))}
      </p>
      <div className="footer__row footer__row--end mono">
        <p>© {new Date().getFullYear()} · {c.built}</p>
        <p>Next.js · GSAP · Lenis</p>
      </div>
    </footer>
  );
}
