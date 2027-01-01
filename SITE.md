# A1 Services site

Vite + React 19 + Tailwind CSS v4 + React Router. Built from the Claude Design export `A1 Services Site v4.dc.html` (all audit passes) with the service photos already in `public/images`, written mobile-first.

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
```

- Content and copy: `src/lib/content.ts` (each service has its own `image` field)
- Design tokens: `src/index.css`
- Routes: `/`, `/services`, `/equipment`, `/about`, `/service-areas`, `/gallery`, `/contact`, `/blog`, `/blog/:slug`
- `vercel.json` rewrites deep links to `index.html` for client-side routing.
