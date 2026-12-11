"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Content, Project } from "@/lib/content";
import { useLenis } from "./SmoothScroll";
import { Browser, Phone } from "./Devices";
import LoopVideo from "./LoopVideo";

type Labels = Content["work"];

export default function CaseStudy({ p, c, onClose }: { p?: Project; c: Labels; onClose: () => void }) {
  const lenis = useLenis();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const open = !!p;
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.classList.add("modal-open");
    closeBtn.current?.focus({ preventScroll: true });
    body.current?.scrollTo(0, 0);
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => {
      lenis?.start();
      document.documentElement.classList.remove("modal-open");
      window.removeEventListener("keydown", key);
    };
  }, [open, lenis, onClose]);

  if (!mounted) return null;
  return createPortal(
    <div
      className={`study ${open ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label={p?.name}
      style={p ? ({ "--tint": p.tint, "--pa": p.accent } as React.CSSProperties) : undefined}
    >
      <div className="study__backdrop" onClick={onClose} />
      <div className="study__sheet" ref={body} data-lenis-prevent>
        {p && (
          <>
            <header className="study__head">
              <div>
                <p className="mono study__tag">
                  {p.tag} · {p.year}
                </p>
                <h2 className="study__name">{p.name}</h2>
              </div>
              <button className="study__close" ref={closeBtn} onClick={onClose} aria-label={c.close} data-cursor="">
                <span />
                <span />
              </button>
            </header>

            <p className="study__pitch">{p.pitch}</p>

            <figure className="study__film">
              <video controls playsInline preload="none" poster={`/media/${p.slug}-film.jpg`} src={p.demo} />
              <figcaption className="mono">▶ {c.fullDemo}</figcaption>
            </figure>

            <div className="study__cols">
              <section>
                <h3 className="mono">{p.study.problemTitle}</h3>
                <p>{p.study.problem}</p>
              </section>
              <section>
                <h3 className="mono">{p.study.builtTitle}</h3>
                <p>{p.study.built}</p>
              </section>
            </div>

            <section className="study__block">
              <h3 className="mono">{c.features}</h3>
              <ol className="study__features">
                {p.study.features.map((f, i) => (
                  <li key={f}>
                    <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                    {f}
                  </li>
                ))}
              </ol>
            </section>

            <section className="study__block">
              <h3 className="mono">{c.gallery}</h3>
              <div className={`study__gallery is-${p.layout}`}>
                {p.clips.map((clip) => (
                  <figure key={clip.key}>
                    {p.layout === "phones" ? (
                      <Phone>
                        <LoopVideo name={clip.key} label={clip.label} />
                      </Phone>
                    ) : (
                      <Browser ratio={p.layout === "duo" ? "1200 / 750" : "1200 / 542"} url={p.urlLabel}>
                        <LoopVideo name={p.layout === "duo" ? `${clip.key}-web` : clip.key} label={clip.label} />
                      </Browser>
                    )}
                    <figcaption className="mono">{clip.label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <div className="study__cols study__meta">
              <section>
                <h3 className="mono">{c.stack}</h3>
                <ul className="chips">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h3 className="mono">{c.team}</h3>
                <p>{p.team}</p>
                <div className="study__links">
                  {p.links.map((l) => (
                    <a key={l.href} className="btn btn--light btn--sm" href={l.href} target="_blank" rel="noreferrer">
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </section>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
