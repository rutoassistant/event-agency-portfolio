# Event & Wedding Agency Portfolio

A production-ready, single-page marketing site for a luxury wedding / event
management agency, built with [Next.js](https://nextjs.org) (App Router,
JavaScript) and styled with hand-written CSS. Use it as a starting point for
your own agency, studio, or boutique brand site.

## Highlights

- **Single-page, section-based layout** — hero, capabilities, category cards,
  process, team gallery, testimonials, FAQ, CTA, and footer, all in one page.
- **Pure-CSS design system** — a warm, editorial palette (ivory / ink / petrol
  / camel), a serif display face, and consistent spacing tokens. No UI
  framework required.
- **Fully self-contained imagery** — all photos ship under `public/img/` so the
  site renders with zero outbound image dependencies.
- **Runs on Bun** — fast dev server and build; also works with npm/yarn/pnpm.

## Tech stack

- Next.js (App Router, JavaScript)
- Vanilla CSS (design tokens in `app/globals.css`)
- [Bun](https://bun.sh) for dev & build (any Node package manager works too)

## Getting started

```bash
# install dependencies
bun install        # or: npm install

# run the dev server
bun dev            # -> http://localhost:3000

# production build + start
bun run build
bun run start
```

> Prefer npm? Swap `bun <cmd>` for `npm run <cmd>` — the scripts are identical.

## Customising

| What | Where |
| --- | --- |
| Site copy, stats, testimonials, FAQ, category cards | `app/page.js` |
| Component layout | `components/*.jsx` |
| Colors, fonts, spacing, section styles | `app/globals.css` |
| Brand name / wordmark | `app/layout.js` + `components/Nav.jsx` |
| Photos | `public/img/` |

Suggested edit order for a new brand: update the text in `app/page.js`, swap
the images in `public/img/`, then tune the palette tokens at the top of
`app/globals.css`.

## Deploying

The site is fully static — it exports to a plain `out/` directory and runs on
any static host.

```bash
# static export (used by all hosts below)
NEXT_EXPORT=1 bun run build     # or: npm run build

# host under a URL subpath (GitHub Pages) — prefix assets accordingly
BASE_PATH=/event-agency-portfolio NEXT_PUBLIC_BASE=/event-agency-portfolio NEXT_EXPORT=1 bun run build
```

| Host | How | Cost |
| --- | --- | --- |
| **GitHub Pages** | Push to `main` — `.github/workflows/deploy-github-pages.yml` builds the subpath export and deploys automatically (site: `https://<user>.github.io/event-agency-portfolio/`) | Free |
| **Cloudflare Pages** | Connect the repo with the "Next.js (Static HTML Export)" preset, or `wrangler pages deploy out/` | Free |
| **Vercel** | Import the repo — builds and deploys natively, no export needed | Free hobby tier |
| **Netlify** | `npx netlify deploy --dir out --prod` (static) or OpenNext plugin (dynamic) | Free tier |

> `cacheComponents`/`partialPrefetching` are enabled by default for
> `next start` / Vercel (they need the Node runtime). The `NEXT_EXPORT=1`
> build disables them automatically — that's a Next.js static-export
> requirement, not a feature loss for this page.

## Project structure

```
.
├── app/
│   ├── layout.js          # <html>, metadata, global styles
│   ├── page.js            # the whole page: data + section markup
│   └── globals.css        # design tokens + all component styles
├── components/
│   ├── Nav.jsx             # sticky nav + brand wordmark
│   ├── Reveal.jsx          # scroll-reveal wrapper (IntersectionObserver)
│   ├── Testimonials.jsx    # testimonial card carousel
│   └── Photo.jsx           # base-path-aware <img> helpers
├── public/
│   └── img/              # self-hosted photography
└── next.config.mjs
```

## License

MIT — do what you want, attribution appreciated but not required.
