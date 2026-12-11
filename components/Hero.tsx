"use client";

import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import type { Content } from "@/lib/content";
import { Browser, Phone } from "./Devices";
import LoopVideo from "./LoopVideo";
import Magnetic from "./Magnetic";
import { useLenis } from "./SmoothScroll";

export const Arrow = ({ down = false }: { down?: boolean }) => (
  <svg className="arrow" viewBox="0 0 20 20" aria-hidden style={down ? { transform: "rotate(90deg)" } : undefined}>
    <path d="M4 10h11M10.5 5.5 15 10l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function renderLine(line: string) {
  return line
    .split(/(\[face\]|\[reel\]|\*[^*]+\*)/)
    .filter(Boolean)
    .map((part, i) => {
      if (part === "[face]")
        return (
          <span className="h-face" key={i} aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/portrait.jpg" alt="" />
          </span>
        );
      if (part === "[reel]")
        return (
          <span className="h-reel" key={i} aria-hidden>
            <video src="/media/hero-browser.mp4" poster="/media/hero-browser.jpg" autoPlay muted loop playsInline />
          </span>
        );
      if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
      return <span key={i}>{part}</span>;
    });
}

export default function Hero({ c }: { c: Content["hero"] }) {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const plain = c.lines.join(" ").replace(/\[(face|reel)\]/g, "").replace(/\*/g, "").replace(/\s+/g, " ").trim();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const hidden = [q(".hero__title"), q("[data-intro]"), q(".stage")];
      if (reducedMotion()) return gsap.set(hidden, { visibility: "visible" });

      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.set(hidden, { visibility: "visible" })
        .from(q(".hero__line-in"), { yPercent: 118, duration: 1.4, stagger: 0.11 })
        .from(q(".h-face"), { scale: 0, rotate: -140, duration: 1.3, ease: "back.out(1.7)" }, 0.4)
        .from(q(".h-reel"), { width: 0, marginRight: 0, duration: 1.3, ease: "expo.inOut" }, 0.45)
        .from(q("[data-intro]"), { y: 28, autoAlpha: 0, duration: 1.1, stagger: 0.07 }, 0.55)
        .from(q(".stage__item"), { y: 140, autoAlpha: 0, duration: 1.6, stagger: 0.12 }, 0.65)
        .from(q(".stage__badge"), { scale: 0.6, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "back.out(2)" }, 1.1);
      document.fonts.ready.then(() => tl.play());

      // The device wall lies back, then stands up as you scroll into it.
      gsap.fromTo(
        q(".stage__inner"),
        { rotateX: 14, scale: 0.93, yPercent: 4 },
        { rotateX: 0, scale: 1, yPercent: 0, ease: "none", scrollTrigger: { trigger: q(".stage")[0], start: "top 96%", end: "top 20%", scrub: true } },
      );
      // Headline drifts away a little slower than the page.
      gsap.to(q(".hero__title"), { yPercent: -18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });

      // Depth parallax under the pointer (fine pointers only).
      if (!window.matchMedia("(pointer: fine)").matches) return;
      const layers = q("[data-depth]").map((el) => ({
        d: Number((el as HTMLElement).dataset.depth),
        x: gsap.quickTo(el, "x", { duration: 1, ease: "power3" }),
        y: gsap.quickTo(el, "y", { duration: 1, ease: "power3" }),
      }));
      const move = (e: PointerEvent) => {
        const mx = e.clientX / window.innerWidth - 0.5;
        const my = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => {
          l.x(mx * 34 * l.d);
          l.y(my * 22 * l.d);
        });
      };
      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    },
    { scope: root },
  );

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const t = document.getElementById(id);
    if (t) lenis ? lenis.scrollTo(t, { duration: 1.6 }) : t.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__status mono" data-intro>
        <span className="pulse" aria-hidden />
        <span>{c.status}</span>
        <span className="hero__sep" aria-hidden>/</span>
        <span>{c.status2}</span>
      </div>

      <h1 className="hero__title" aria-label={plain}>
        {c.lines.map((line, i) => (
          <span className="hero__line" key={i} aria-hidden>
            <span className="hero__line-in">{renderLine(line)}</span>
          </span>
        ))}
      </h1>

      <div className="hero__foot">
        <p className="hero__lede" data-intro>
          {c.lede}
        </p>
        <div className="hero__actions" data-intro>
          <Magnetic>
            <a className="btn btn--accent" href="#contact" onClick={jump("contact")}>
              {c.ctaPrimary} <Arrow />
            </a>
          </Magnetic>
          <a className="btn btn--line" href="#work" onClick={jump("work")}>
            {c.ctaSecondary} <Arrow down />
          </a>
        </div>
        <ul className="hero__proof mono" data-intro>
          {c.proof.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>

      <div className="stage">
        <div className="stage__inner">
          <div className="stage__item stage__browser">
            <div className="par" data-depth="0.45">
              <Browser url="thirdeye-pwa.vercel.app" ratio="1200 / 750">
                <LoopVideo name="thirdeye-day-web" label="ThirdEye" />
              </Browser>
            </div>
          </div>
          <div className="stage__item stage__phone stage__phone--back">
            <div className="par" data-depth="0.9">
              <Phone>
                <LoopVideo name="moviq-globe" label="MOVIQ" />
              </Phone>
            </div>
          </div>
          <div className="stage__item stage__phone stage__phone--main">
            <div className="par" data-depth="1.35">
              <Phone>
                <LoopVideo name="hero-phone" label="Catalyst, MOVIQ, ThirdEye" />
              </Phone>
            </div>
          </div>
          {c.badges.map((b, i) => (
            <span className={`stage__badge stage__badge--${i + 1}`} key={b}>
              <span className="par" data-depth={1.6 - i * 0.25}>
                <i aria-hidden />
                {b}
              </span>
            </span>
          ))}
        </div>
        <p className="stage__note mono" data-intro>
          ↳ {c.note}
        </p>
      </div>
    </section>
  );
}
