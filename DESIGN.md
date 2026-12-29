# Sumrun Infratech: redesign direction

Concept name: **DATUM**. In civil engineering a datum is the fixed reference line every level, chainage and
elevation is measured from. The whole site is built on that idea: hairline datum rules, survey-style
coordinates, railway chainage counters (`KM 000+000`) and drawing-sheet title blocks, carried by
real site photography of Sumrun's own work.

---

## 1. Reference research (10 award-recognised sites)

Libraries were confirmed by inspecting each live site's scripts in a browser (Dec 2026), not guessed.

| # | Site | Recognition | Sector | Stack found | What we take |
|---|------|-------------|--------|-------------|--------------|
| 1 | [Kononenko Architectural Bureau](https://kononenkogroup.com/) | Awwwards SOTD, Codrops case study | Architecture | Nuxt 4, GSAP (SplitText, ScrollTrigger), Lenis, Three.js r184 | One shared clock: Lenis drives ScrollTrigger and the WebGL loop runs on `gsap.ticker`. "Sketch reveal": drawings turn into ink as you scroll. Numeric preloader. Wipe page transitions. |
| 2 | [Vaulk](https://vaulk.com/) | Awwwards SOTD (May 2026) | UHPC concrete infrastructure | Nuxt, GSAP + ScrollTrigger, Lenis, 7 canvases, 5 videos | Dark concrete palette, mono `LOADING 0 / 100` loader bar, technical spec sheet tone. |
| 3 | [Edifis](https://edifis.ca/en/) | Awwwards SOTD | Real-estate development and construction | Nuxt, Three.js r146, 6 videos | Neue Haas Grotesk Display + Akkurat Mono pairing, giant wordmark intro, navy and concrete grey. |
| 4 | [PDA Architecture](https://pda.archi/en) | Awwwards SOTD | Architecture | Nuxt, GSAP (ScrollTrigger, SplitText), Lenis | Warm off-white `#ECEAE5`, Sequel Sans, line-by-line SplitText reveals, restraint. |
| 5 | [LPAS](https://lpas.com/) | Awwwards SOTD | Architecture and interiors | GSAP + ScrollTrigger, Lenis, Swup page transitions | Process-driven storytelling, single grotesk (Aeonik), page transitions without a framework. |
| 6 | [OSE Engineering](https://www.ose-engineering.fr/) | Awwwards Honorable Mention (2026) | Engineering | Webflow, GSAP + ScrollTrigger, Lenis | Deep teal-ink background, Geist + Space Mono, engineering-as-data voice. |
| 7 | [Structure Consulting Engineers](https://structureengineering.com.au/) | Awwwards Honorable Mention | Structural engineering | Custom, Sequel Sans + PP Fraktion Mono | Photo masked inside a giant letterform on load, light concrete `#F5F5F5`. |
| 8 | [Trionn](https://trionn.com/) | FWA, CSSDA, Codrops case study | Studio (India) | GSAP, Three.js, Lenis, Web Audio | Lenis driven from `gsap.ticker`; Familjen Grotesk + Neue Haas + Martian Mono trio. |
| 9 | [Lusion](https://lusion.co/) | Multiple Awwwards SOTD / FWA | 3D studio | Three.js r158, 3 canvases | Performance discipline for WebGL that sits behind DOM content. |
| 10 | [Igloo Inc.](https://www.igloo.inc/) | Awwwards Site of the Year 2024 | Tech | Three.js r165 | Procedural geometry as hero, scroll as camera path. |

### Patterns seen across them
- **Engine:** GSAP + ScrollTrigger + Lenis appears on 7 of 10. SplitText on the text-heavy ones. Three.js where there is a hero object.
- **Type:** one strong grotesk + one mono for technical labels (Neue Haas / Akkurat Mono, Geist / Space Mono, Sequel / Fraktion Mono, Familjen / Martian Mono).
- **Colour:** concrete off-whites (`#ECEAE5`, `#F5F5F5`) against near-black ink, one accent at most.
- **Motion thinking:** motion explains structure (lines draw, things assemble), it is interruptible, and quiet sections balance loud ones (Kononenko's "not every interaction needs to be an experiment").
- **Chrome:** numeric preloaders, wipe transitions, oversized type, hairline grids, mono metadata everywhere.

---

## 2. Sumrun's own design system (original, not a copy of any one reference)

### Colour
| Token | Hex | Use |
|---|---|---|
| `--concrete` | `#ECE8E1` | Page ground (dusty cured concrete, matches the site photos) |
| `--concrete-2` | `#E2DDD4` | Panels |
| `--ink` | `#121311` | Text, dark sections (ballast) |
| `--ink-2` | `#1C1D1A` | Dark panels |
| `--rebar` | `#C8481C` | The one accent: TMT rebar rust, signal |
| `--line` | `rgba(18,19,17,.14)` | Datum hairlines |
| `--signal` | `#3E9B5F` | "Ongoing" status dot only |

### Type (all free, Google Fonts)
- **Archivo** (variable, width 62 to 125). Expanded width for display headlines, normal width for body. One family carries both, like an engineering drawing's lettering.
- **JetBrains Mono** for codes, chainage, coordinates and labels (`SIPL-MH-01`, `SRV-03`, `25.3176° N`).

### Motion engine
- **Lenis** smooth scroll, driven from `gsap.ticker` so scroll, tweens and WebGL share one clock (the Kononenko and Trionn pattern).
- **GSAP 3 + ScrollTrigger + SplitText** (all free since GSAP 3.13).
- **Three.js**: a procedural steel-truss railway bridge drawn as blueprint lines in the hero. It assembles member by member on load, and scroll dollies the camera along the track. Runs on the GSAP ticker, pauses when off-screen, and falls back to a static image if WebGL is missing.
- **View-transition wipe**: a rebar-coloured panel wipes between pages.
- All motion respects `prefers-reduced-motion`.

### Signature moments
1. **Chainage preloader:** `KM 000+000` counts to `KM 100+000` while a datum line draws across.
2. **Hero model, two versions:** above 900px, a WebGL truss bridge drawn in lines under the headline (`src/js/truss.js`). At 900px and below, an upright RCC building frame with a tower crane in its own stage (`src/js/tower.js`): cast floor by floor on load, storeys separate on scroll, turns with a finger. A bridge is too wide to read on a portrait screen. Only the version in use is downloaded.
3. **India map:** all states and union territories with India's boundary as on the Survey of India political map, over a lat/long graticule. Uttar Pradesh, Maharashtra and Punjab are tinted; Varanasi HQ, Kolhapur and Mukerian sit at their true coordinates, linked by dashed "rail" lines. Generated by `npm run map`; the CC BY 4.0 credit under the map must stay.
4. **Pinned project run:** projects scroll horizontally like a rail corridor with chainage ticks.
5. **Workforce bars:** 48 people split into Site Engineers 3, Supervisors 5, Skilled 15, Unskilled 25, filling like a load diagram.
6. **Title-block footer:** the footer is laid out like a drawing sheet title block (project, sheet, scale, drawn by).

### Content source
Every fact is taken from the live sumruninfratech.com (scraped 21 Dec 2026). See `content/sumrun-content.md`.
