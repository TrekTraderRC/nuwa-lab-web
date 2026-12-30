# NUWA Lab Website — V5

**Research-Driven Venture Studio**  
*From research to innovation. From innovation to commercial value.*

This package includes the **Next.js + React + TypeScript** website source and a **self-contained standalone visual preview**. V5 reconstructs the first-screen Hero around NUWA Lab's cross-disciplinary engineering identity rather than a healthcare-specific laboratory aesthetic.

## Changes from V4

- Enlarged the left headline, supporting copy and calls to action, while expanding the right research → product → ventures interactive orbit. The composition now deliberately spans more of the width instead of clustering at the centre.
- The desktop Hero occupies the visible viewport beneath the 75px header (`min-height: calc(100svh - 75px)`). It can grow when the content cannot fit, rather than cropping content.
- Removed the prominent DNA illustration and cell textures. The abstract visual system now combines **orbit, continuous data flow, engineering topology, contour mesh, and signal**. One faint public-health waveform remains as a nod to the current healthcare work.
- Added a small **"Exploring across disciplines"** row: Healthcare AI, Financial Systems, Physical AI & Agriculture, Software Engineering, Cybersecurity. These are *application areas / horizons*, not claims that five ventures have been launched. **Only two active ventures** are listed elsewhere.
- Dark theme retains rich deep-purple atmosphere. Light theme remains warm ivory, cream, blush and lavender, with weaker decorative lighting to protect text readability.
- Canvas particle and wave paths are computed as a unified field rather than loading decorative still images. Animation is restrained, and reduced-motion preferences are respected.

## Pages

| Page | Description |
|---|---|
| `/` | Studio positioning, animated Hero, active projects, commercialisation process |
| `/ventures/` | Project directory |
| `/ventures/ndis-ai/` | NDIS AI project showcase: description, images/media placeholder, external Demo URL slot |
| `/ventures/auslan-ai/` | Auslan AI project showcase: description, images/media placeholder, external Demo URL slot |
| `/about/` | Strategy, approach and organisation |
| `/research/` | Reserved for publications and research updates |
| `/contact/` | Email placeholder and Formspree-ready contact form |

**No genuine or simulated AI demo is embedded.** The real demos will live on other sites. The project pages only provide copy, media space and outbound links.

## View the design without installing dependencies

Unzip and open `preview/index.html` in a modern browser. It has interactive theme switching, basic linked pages and the Canvas Hero renderer. The `preview/` folder also includes screenshot references. The standalone preview is *not* an actual Next.js build.

## Start the Next.js application

Install Node.js 22+ and use PowerShell inside the project root:

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Visit **http://localhost:3000**. For a production check:

```powershell
npm run typecheck
npm run build
```

`next.config.ts` enables static export; deploy the built `out/` folder to a compatible static hosting platform. Rebuild after changing environment variables.

**Verification limitation:** V5's TSX components were syntax-transpiled, and the standalone preview was tested in Chromium at 1600×900, 1920×1080, 1440×900 and 390×844. Current environment lacks registry access to install Next.js dependencies, so the complete Next.js production build has **not** been verified here. Run the commands above on a connected development machine before launch.

## Project descriptions and external demo URLs

Edit `lib/content.ts` for all project text, and `components/project-visual.tsx` for concept illustration or approved screenshots. Do not place private NDIS participant/client materials on a public page.

Configure the **real** demo sites in `.env.local`:

```dotenv
NEXT_PUBLIC_NDIS_DEMO_URL=
NEXT_PUBLIC_AUSLAN_DEMO_URL=
```

Until configured, the buttons deliberately indicate that a link is not yet available. When present, only HTTP(S) URLs are accepted; external links open in a new tab.

## Contact page / Formspree

Create your own form in [Formspree](https://formspree.io/), obtain its endpoint ID, and set these values in `.env.local`:

```dotenv
NEXT_PUBLIC_FORMSPREE_ID=
NEXT_PUBLIC_CONTACT_EMAIL=
```

When unset, submission is disabled with an explanation. The example email in the interface is not a real address. Review anti-spam, privacy information and contact consent before publishing.

## Customise the Hero

- `app/page.tsx` — copy, buttons, orbit placement and cross-domain labels.
- `components/orbit.tsx` — interactive central innovation cycle.
- `components/hero-backdrop.tsx` — ambient geometry, soft network topology, minimal health waveform and Canvas element.
- `public/visuals/hero-flow.js` — continuous motion field with resize/reduced-motion handling.
- `app/globals.css` — theme tokens, full-screen composition, tablet and mobile breakpoints.
- `preview/index.html` / `preview/style.css` — standalone HTML reference. If you change the Next.js Hero or global CSS, update the standalone preview separately to keep them visually aligned.

The brand should remain **research-driven and cross-domain**. Current healthcare examples belong primarily in the venture cards and project pages; finance, agriculture, software and cyber should be represented as possible research/application directions until actual initiatives are confirmed.

## Checklist before publishing

1. Add final NUWA Lab domain, legal details, contact address and a privacy notice.
2. Review all business/project claims and replace media placeholders with approved images.
3. Configure the two external Demo URLs and Formspree form ID.
4. Run `npm install`, `npm run typecheck`, and `npm run build`.
5. Test keyboard navigation, theme persistence, reduced-motion, mobile menu and contact form on the published domain.
