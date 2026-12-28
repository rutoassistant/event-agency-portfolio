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
| Brand name / wordmark | `app/layout.js` + `components/Navbar.jsx` |
| Photos | `public/img/` |

Suggested edit order for a new brand: update the text in `app/page.js`, swap
the images in `public/img/`, then tune the palette tokens at the top of
`app/globals.css`.

## Project structure

```
.
├── app/
│   ├── layout.js          # <html>, metadata, global styles
│   ├── page.js            # the whole page: data + section markup
│   └── globals.css        # design tokens + all component styles
├── components/
│   ├── Navbar.jsx
│   ├── Categories.jsx
│   ├── Process.jsx
│   ├── Team.jsx
│   ├── Testimonials.jsx
│   ├── Faq.jsx
│   └── Footer.jsx
├── public/
│   └── img/              # self-hosted photography
└── next.config.mjs
```

## License

MIT — do what you want, attribution appreciated but not required.
