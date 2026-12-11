"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/reveal";
import type { Content } from "@/lib/content";
import { Browser, Phone } from "./Devices";
import LoopVideo from "./LoopVideo";

// Rows that open on hover; a live preview of the real work follows the cursor (desktop).
export default function Services({ c }: { c: Content["services"] }) {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  useReveal(root);

  useGSAP(
    () => {
      if (!window.matchMedia("(pointer: fine)").matches) return;
      const x = gsap.quickTo(preview.current, "x", { duration: 0.7, ease: "power3" });
      const y = gsap.quickTo(preview.current, "y", { duration: 0.7, ease: "power3" });
      const move = (e: MouseEvent) => {
        x(e.clientX + 30);
        y(e.clientY - 140);
      };
      window.addEventListener("mousemove", move);
      return () => window.removeEventListener("mousemove", move);
    },
    { scope: root },
  );

  const enter = (i: number | null) => {
    setHover(i);
    vids.current.forEach((v, k) => {
      if (!v) return;
      if (k === i) v.play().catch(() => {});
      else v.pause();
    });
  };

  return (
    <section className="services" id="services" ref={root}>
      <div className="section-head">
        <p className="label mono">(02) {c.label}</p>
        <h2 className="h2" data-split>
          {c.title}
        </h2>
        <p className="section-head__intro" data-fade>
          {c.intro}
        </p>
      </div>

      <ul className="services__list" onMouseLeave={() => enter(null)}>
        {c.items.map((s, i) => (
          <li className={`svc ${hover !== null && hover !== i ? "is-dim" : ""} ${hover === i ? "is-hover" : ""}`} key={s.title} onMouseEnter={() => enter(i)} data-fade>
            <span className="svc__num mono">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="svc__title">{s.title}</h3>
            <div className="svc__body">
              <p>{s.text}</p>
              <ul className="chips">
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="svc__seen mono">
                {c.seen} · {s.seen.join(" · ")}
              </p>
            </div>
            <div className={`svc__inline is-${s.kind}`}>
              {s.kind === "phone" ? (
                <Phone>
                  <LoopVideo name={s.preview} />
                </Phone>
              ) : (
                <Browser ratio={s.preview.startsWith("xora") ? "1200 / 542" : "1200 / 750"}>
                  <LoopVideo name={s.preview} />
                </Browser>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className={`svc-preview ${hover !== null ? "is-on" : ""}`} ref={preview} aria-hidden>
        {c.items.map((s, i) => (
          <div key={s.title} className={`svc-preview__item is-${s.kind} ${hover === i ? "is-active" : ""}`}>
            {s.kind === "phone" ? (
              <Phone>
                <video ref={(el) => void (vids.current[i] = el)} className="vid" src={`/media/${s.preview}.mp4`} poster={`/media/${s.preview}.jpg`} muted loop playsInline preload="none" />
              </Phone>
            ) : (
              <Browser ratio={s.preview.startsWith("xora") ? "1200 / 542" : "1200 / 750"}>
                <video ref={(el) => void (vids.current[i] = el)} className="vid" src={`/media/${s.preview}.mp4`} poster={`/media/${s.preview}.jpg`} muted loop playsInline preload="none" />
              </Browser>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
