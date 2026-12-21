# Haris Mehmood — Product Design Portfolio(In Process)
For Visit: https://harismehmood.vercel.app

An illustrated portfolio for Haris Mehmood, a product designer drawn to design engineering. A hand-drawn Haris guides visitors through the site, from a full-width ink-on-paper hero to selected work, experience, and contact.

## What’s inside

- **Interactive tour:** Pick a stop to preview it, or tap the illustrated Haris for another line.
- **Selected work:** Explore Riden, Wolfin, and AAN Tourism, with links to the original case studies where available.
- **Experience and contact:** See Haris’s design roles, education, and certifications, then reach him by email or LinkedIn. The intro form only copies a draft to the clipboard; it doesn’t send or store anything.

Built with React, TypeScript, Vite, and Tailwind CSS. The site is frontend-only and doesn’t require a database or environment variables.

## Run locally

Use Node.js **22.12+** (on the Node 22 line) and pnpm **10.34.3**. If you use [mise](https://mise.jdx.dev/), `mise install` installs the tools configured for the project.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite.

## Check and build

```bash
pnpm exec tsc --noEmit
pnpm build
pnpm preview
```

Vite writes the production site to `dist/`. For GitHub Pages hosted at `https://<owner>.github.io/<repo>/`, build with `pnpm build --base=/<repo>/` and publish `dist/` as the Pages artifact.

## Update the portfolio

| File | What to edit |
| --- | --- |
| `src/App.tsx` | Tour stops and dialogue, character illustration, project details, experience, and contact links |
| `src/index.css` | Typography, colors, and paper texture |
| `index.html` | Browser title, description, and favicon link |
| `public/favicon.png` | Handwritten “Hm” browser-tab icon |

The project uses Google Fonts and loads some project images from Haris’s [original Framer portfolio](https://harismehmood.framer.website/). Project cards have a fallback if an image can’t load.
