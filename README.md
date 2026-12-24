# BrandForge Studio ✦

A complete startup launch-kit generator that runs entirely in the browser.
Enter one business brief — idea, industry, target audience, tone, keywords,
budget — and forge everything a new brand needs, with every module sharing
the same project state.

**Live canonical URL:** https://2mzya.github.io/BrandForge/

## The 10 modules

1. **Business name generator** — 50 names per run across compound, invented,
   prefix/suffix and Arabic-transliteration styles, each scored for length and
   pronounceability, with `.com` / `.io` / `.co` domain-format validation
   (format only; real availability must be checked at a registrar),
   favorites, copy and regenerate.
2. **Logo studio** — 29 inline SVG icons, 7 Google Fonts (OFL), 8 color
   schemes, 3 layouts (icon left / top / badge), a live variant grid, and
   SVG + PNG (canvas) downloads.
3. **Color palette generator** — complementary, analogous, triadic and
   monochrome harmonies from a base color or industry mood, lockable
   swatches, copy-hex, and a full WCAG contrast matrix with AA/AAA verdicts.
4. **Slogan generator (EN + AR)** — 40 English and 40 Arabic slogans per
   project from tone/audience-aware templates, favorites and copy.
5. **Landing page builder** — live `srcdoc` preview using the generated
   name, colors, slogan and pricing tiers; editable headline, subtext, CTA,
   features and pricing note; exports a standalone single-file HTML page.
6. **Business plan generator** — executive summary, problem, solution,
   TAM/SAM/SOM inputs, editable competitor table, revenue model, cost
   breakdown, break-even calculator with chart; Markdown export and print.
7. **Pricing calculator** — cost-plus, margin pricing, competitor anchor,
   recommended price, 3 subscription tiers, break-even units, monthly
   profit and a revenue-vs-cost chart.
8. **30-day social content calendar** — platform choice, content pillars,
   30 posts with hook, caption, hashtags and CTA in English or Arabic;
   CSV export and copy.
9. **Pitch deck outline** — 11 slides generated from project data, in-app
   preview with keyboard navigation, Markdown and standalone HTML exports.
10. **Brand kit export** — full project JSON download/import and a printable
    HTML brand book (logo, colors, fonts, voice, slogans).

Plus: saved projects in `localStorage` (save / load / duplicate / delete,
autosave of the current project), full EN/AR UI toggle with RTL switching,
a dashboard with completion progress, a one-click sample project,
keyboard-accessible controls and a responsive layout. Two clearly marked
ad slots are ready for a sponsor or ad network.

## Tech

Vanilla HTML/CSS/JS only — no external JS libraries, no build step, no
backend. Google Fonts (DM Sans, Manrope, IBM Plex Sans Arabic, plus logo
fonts; all OFL) are the only external assets. User data never leaves the
device.

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Deploy

Push to `main` and enable GitHub Pages with **GitHub Actions** as the
source. `.github/workflows/pages.yml` checks out the repo, configures
Pages, uploads the site artifact and deploys it.

## Files

- `index.html` — page shell, SEO/OG/JSON-LD
- `assets/style.css` — design system (light, minimal, gold accent, RTL aware)
- `assets/app.js` — all 10 modules, i18n, state, exports
- `sitemap.xml`, `robots.txt` — canonical `https://2mzya.github.io/BrandForge/`
- `.github/workflows/pages.yml` — Pages deployment
- `LICENSE` — proprietary, all rights reserved (see sale exception)
- `SALES_LISTING.md` — sale details

## License

Proprietary. © 2026 Mohamad Z. All rights reserved. See `LICENSE`.
