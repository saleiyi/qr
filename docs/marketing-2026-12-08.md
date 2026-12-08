# Tagronda marketing release — 2026-12-08

All three requested content batches are implemented together: 26 static pt-BR
pages (home, seven product pages, eight guides, eight glossary entries, two indexes).
The adopted page plan is the user's supplied SEO proposal, second revision.

## Architecture and behavior

`npm run build` runs Vite and then the `build-static-marketing` plugin. It preserves
the React entry at `dist/_workspace/index.html` and generates the public HTML with
`scripts/build-marketing.ts`. Data lives under `src/marketing/`.

Marketing pages require no JavaScript to read their content, follow links or open
FAQs. Every page has its own title, description, canonical, Open Graph metadata,
one H1, semantic content and structured data. The output sitemap contains 26 URLs.
Unknown public routes use the actual `404.html` response. Explicit Pages rewrites
keep `/login`, `/activate`, `/app`, `/a/*` and `/demo/*` on the React app without
clean-URL redirects changing their address. Private routes remain excluded from
the sitemap. `/inspecao-de-extintores/` redirects to the combined extinguisher page.

The public tools include a local checklist example with CSV export, an MTTR
calculator and an hours-person calculator. Three CSV templates are generated at
`/modelos/`. The QR example encodes the real public demonstration equipment URL.

## Images and visual design

Palette: navy `#132D40`, green `#176B5B`, slate `#526980`, pale green `#EDF4F2`,
white `#FFFFFF`. Typography uses the existing IBM Plex Sans identity. Editorial
photos lead the page; readable article columns, tables and accessible native SVG
diagrams carry the practical explanation. On phones the process becomes a 2×2
sequence so all four stages remain visible. Navigation and FAQ support keyboard use.

Both images were created with the built-in image generation tool. The original
generated PNGs remain in the tool's generated-images directory. Project assets:

- `public/marketing/images/inspection-editorial.webp` — 155,600 bytes, 1280 px wide.
- `public/marketing/images/workbench-editorial.webp` — 144,314 bytes, 1280 px wide.

Prompt 1:

> Create a polished editorial photograph for Tagronda, a Brazilian equipment inspection and preventive maintenance SaaS website. Landscape panoramic composition approximately 3:2. A Brazilian industrial maintenance technician wearing navy blue workwear, appropriate clear safety glasses and a safety helmet, standing beside a stationary industrial pump in a clean, daylight-filled workshop, checking a smartphone against a small equipment identification label. Human, candid, credible industrial atmosphere, realistic materials and restrained teal details, no dramatic sparks. Phone screen not legible, identification tag has a simple graphic code pattern, not promotional copy. Main subject toward center/right with a little breathing room around the machine. Modern commercial editorial photography, natural soft light, muted steel blue and forest green colors, fine authentic detail. No text, no logos, no watermark, no invented UI, no collage.

Prompt 2:

> Editorial commercial photograph for a Brazilian equipment-maintenance software website. Landscape 3:2 composition. Close view of a clean maintenance workbench with a stationary disassembled industrial electric motor, metal bearing and caliper on the bench, a navy-sleeved technician with appropriate safety glasses and work gloves carefully examining a component. Clearly powered off, no live electrical connections, no unsafe action. Workshop in soft daylight, realistic brushed metal textures and a restrained blue/green color story. Authentic, practical, thoughtful maintenance photography, organized tools, no exaggerated sparks or sci-fi. Leave breathing room around the subject for responsive cropping. No text, logos, watermarks, promotional signs, or collage.

Generated photography is captioned as illustrative. The sample UI and label are
explicitly demonstrations. No customer testimonial, certification or performance
claim was fabricated.

## Verification and deployment record

- Local production build and TypeScript pass.
- The 20 existing domain/client checks pass.
- Five marketing browser checks cover all public page HTML/metadata and internal
  related links, no-JavaScript reading, real 404 and application route preservation,
  downloads/calculators, mobile navigation and 375/768/1440 px layouts.
- The full pre-existing backend suite was also attempted: legacy password-login
  fixtures in the schedule and workerd tests now fail with `SLIDER_REQUIRED`,
  reflecting the already-deployed GoCaptcha requirement. No backend/authentication
  implementation was modified by this marketing release or weakened for the tests.
  This finding is separate from the passing marketing route and tool checks.
- Existing account, billing, OAuth, captcha and factory working-copy changes were
  preserved. The previous production release is
  `bd7e238e-9fd3-44b5-b879-17da6e0cb21b` (2026-12-05, existing dirty deployment).
  The marketing deployment uses the same working copy, with the production D1/R2
  bindings and secret environment preserved.

To run the focused checks after a build:

```sh
npx playwright test --config playwright.marketing.config.ts
```

For a deployed alias, set `MARKETING_ORIGIN`; set `MARKETING_PROXY` only if needed
by the local network. Deployment IDs and final production smoke results are recorded
after publication. Sitemap publication is distinct from authenticated Search Console
submission; no Search Console action or ranking result is claimed by this release.

### Published result

- Production origin: https://tagronda.com/.
- Production deployment: `c6762ba4-e480-4de6-8b87-5e38d8e15162`.
- Runtime source: `fdcacd27d08a8262ca29bf6b6c42ba4c3c09c126` plus the preserved
  pre-existing working-copy account/billing code. No unrelated changes were staged.
- Preview deployment: `3ffe30aa`, alias `pilot-staging.tagronda.pages.dev`.
- All five focused checks passed on local Pages, preview and the production origin.
  The final branded-title update separately passed the complete live HTML/metadata
  check. Every public title includes the Tagronda suffix and stays within 60 characters.
- Production home responds 200 with indexing allowed, API health is ready,
  anonymous workspace access returns 401, and the published sitemap has 26 URLs.
- Production D1/R2 bindings and all 13 existing environment variable names were
  read back unchanged after publication. No database migration or real-data write
  was performed for this marketing release.
