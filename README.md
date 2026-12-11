# Oussema Hafsi · Portfolio

Bilingual (EN / FR) portfolio: mobile & full-stack developer, Tunis.

- **Stack:** Next.js 16 (App Router, static export of `/en` and `/fr`), React 19, GSAP + ScrollTrigger, Lenis, TypeScript.
- **Content:** every word lives in `lib/content.ts` (`t(en, fr)`), components only render it.
- **Media:** `public/media` holds short loops cut from the real project demo videos, with a `.jpg` poster for each.
- **Themes:** light "paper" and dark, no flash on load, circular view-transition on toggle.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Structure (App Router layout, GSAP / Lenis setup, magnetic buttons) started from
[Saif Chkili's portfolio](https://github.com/ChkiliSaif741/portfolio), with his agreement.
Design, content and media are original.
