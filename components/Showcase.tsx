"use client";

import { useCallback, useRef, useState } from "react";
import type { Project } from "@/lib/content";
import { Browser, Phone } from "./Devices";
import LoopVideo from "./LoopVideo";

// A live product tour: each clip plays once, its tab fills like a story, then the next one starts.
export default function Showcase({ p }: { p: Project }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const n = p.clips.length;
  const clip = p.clips[active];

  const next = useCallback(() => setActive((a) => (a + 1) % n), [n]);
  const progress = useCallback((v: number) => tabs.current?.style.setProperty("--p", v.toFixed(3)), []);
  const pick = (i: number) => {
    tabs.current?.style.setProperty("--p", "0");
    setActive(i);
  };

  return (
    <div className={`show show--${p.layout}`}>
      <div className="show__devices">
        {p.layout === "browser" && (
          <Browser url={p.urlLabel} ratio="1200 / 542" className="show__browser">
            <LoopVideo key={clip.key} name={clip.key} loop={false} onEnded={next} onProgress={progress} label={clip.label} className="is-fresh" />
          </Browser>
        )}

        {p.layout === "duo" && (
          <>
            <Browser url={p.urlLabel} ratio="1200 / 750" className="show__browser">
              <LoopVideo key={clip.key} name={`${clip.key}-web`} loop={false} onEnded={next} onProgress={progress} label={clip.label} className="is-fresh" />
            </Browser>
            <Phone className="show__phone">
              <LoopVideo key={clip.key} name={`${clip.key}-phone`} label={clip.label} className="is-fresh" />
            </Phone>
          </>
        )}

        {p.layout === "phones" &&
          p.clips.map((c, i) => {
            const pos = (i - active + n) % n; // 0 = front, 1 = right, n-1 = left
            const slot = pos === 0 ? "front" : pos === 1 ? "right" : pos === n - 1 ? "left" : "back";
            return (
              <button
                key={c.key}
                className={`show__slot is-${slot}`}
                onClick={() => pos !== 0 && pick(i)}
                tabIndex={slot === "left" || slot === "right" ? 0 : -1}
                aria-label={c.label}
                data-cursor={pos === 0 ? "" : "Play"}
              >
                <Phone>
                  {pos === 0 ? (
                    <LoopVideo name={c.key} loop={false} onEnded={next} onProgress={progress} label={c.label} className="is-fresh" />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="vid" src={`/media/${c.key}.jpg`} alt="" loading="lazy" />
                  )}
                </Phone>
              </button>
            );
          })}
      </div>

      <div className="show__tabs" ref={tabs} role="tablist" aria-label={p.name}>
        {p.clips.map((c, i) => (
          <button key={c.key} role="tab" aria-selected={i === active} className={`tab ${i === active ? "is-active" : ""} ${i < active ? "is-done" : ""}`} onClick={() => pick(i)}>
            <span className="tab__bar" aria-hidden />
            <span className="tab__label">{c.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
