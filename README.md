# Sumrun Infratech: website redesign

A from-scratch redesign of [sumruninfratech.com](https://www.sumruninfratech.com/) for Sumrun Infratech Private Limited (Varanasi).

- Design direction and the 10-site award research: [DESIGN.md](DESIGN.md)
- Every fact used on the site, scraped from the live site: [content/sumrun-content.md](content/sumrun-content.md)

## Run it

```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview    # serve dist/ at http://localhost:4173
```

`npm run media` regenerates `public/media/` (WebP + JPG at 800 and 1600 px) from the client's original photos in `source-media/`.

## Stack

| Piece | Choice |
|---|---|
| Build | Vite, multi-page (clean URLs that match the old site: `/about/`, `/projects/kolhapur-site-works/` …) |
| Smooth scroll | Lenis, driven from `gsap.ticker` |
| Animation | GSAP 3 + ScrollTrigger + SplitText |
| WebGL | Three.js (home hero only, lazy-loaded, with an image fallback). Truss bridge on wide screens, RCC frame and tower crane at 900px and below |
| Type | Archivo (variable width) + JetBrains Mono, Google Fonts |

Shared header and footer live in `partials/` and are inlined at build time by a small plugin in `vite.config.js` (`<!--#include header -->`).

## Pages

`/` · `/about/` · `/services/` · `/projects/` · `/projects/kolhapur-site-works/` · `/projects/mukerian-site-works/` · `/clientele/` · `/contact/` · `404.html`

## Open items for go-live

- **Inquiry form**: validates and opens a pre-filled email to contact@sumruninfratech.com. To log inquiries in the existing CMS instead, replace the submit handler in `src/js/pages.js` (`initForm`) with a POST to the API.
- **Photos**: all imagery is the client's own (7 photos + site reel). More site photos would strengthen the project pages.
- Motion respects `prefers-reduced-motion`; the chainage loader plays once per browser session.
