"use client";

import { useRef, useState } from "react";
import { useReveal } from "@/lib/reveal";
import { site, type Content } from "@/lib/content";
import Magnetic from "./Magnetic";
import { Arrow } from "./Hero";

// A tiny brief builder: no backend, it opens the visitor's own email app or WhatsApp with everything filled in.
export default function Contact({ c }: { c: Content["contact"] }) {
  const root = useRef<HTMLElement>(null);
  const [need, setNeed] = useState(0);
  const [when, setWhen] = useState(1);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);
  useReveal(root);

  const body = [c.hello, "", `${c.needLabel}: ${c.needs[need]}`, `${c.whenLabel}: ${c.whens[when]}`, "", msg.trim(), "", name.trim() ? `— ${name.trim()}` : ""]
    .join("\n")
    .trim();
  const subject = `${c.subject} · ${c.needs[need]}`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const em = (s: string) => (s.startsWith("*") ? <em>{s.slice(1, -1)}</em> : s);

  return (
    <section className="contact" id="contact" ref={root}>
      <div className="contact__left">
        <p className="label mono">(05) {c.label}</p>
        <h2 className="contact__title">
          {c.title.map((l, i) => (
            <span key={i} data-split>
              {em(l)}
            </span>
          ))}
        </h2>
        <p className="contact__intro" data-fade>
          {c.intro}
        </p>

        <div className="contact__direct" data-fade>
          <p className="mono">{c.direct}</p>
          <button className="contact__email" onClick={copy} data-cursor={copied ? c.copied : c.copy}>
            {site.email}
            <span className="mono">{copied ? `✓ ${c.copied}` : c.copy}</span>
          </button>
          <ul className="contact__links">
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
                WhatsApp ↗
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            </li>
            <li>
              <a href="/cv/Oussema_Hafsi_CV_EN.pdf" target="_blank" rel="noreferrer">
                {c.cvEn} ↓
              </a>
            </li>
            <li>
              <a href="/cv/Oussema_Hafsi_CV_FR.pdf" target="_blank" rel="noreferrer">
                {c.cvFr} ↓
              </a>
            </li>
          </ul>
        </div>
      </div>

      <form className="brief" data-fade onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="mono">{c.needLabel}</legend>
          <div className="pills">
            {c.needs.map((n, i) => (
              <button type="button" key={n} className={`pill ${need === i ? "is-on" : ""}`} aria-pressed={need === i} onClick={() => setNeed(i)}>
                {n}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mono">{c.whenLabel}</legend>
          <div className="pills">
            {c.whens.map((w, i) => (
              <button type="button" key={w} className={`pill ${when === i ? "is-on" : ""}`} aria-pressed={when === i} onClick={() => setWhen(i)}>
                {w}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="field">
          <span className="mono">{c.nameLabel}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        <label className="field">
          <span className="mono">{c.msgLabel}</span>
          <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={c.msgPlaceholder} rows={4} />
        </label>
        <div className="brief__actions">
          <Magnetic>
            <a className="btn btn--accent" href={mailto}>
              {c.send} <Arrow />
            </a>
          </Magnetic>
          <a className="btn btn--line" href={wa} target="_blank" rel="noreferrer">
            {c.whatsapp} ↗
          </a>
        </div>
      </form>
    </section>
  );
}
