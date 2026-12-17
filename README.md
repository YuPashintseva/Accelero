# Accellero

Accellero is a React and TypeScript dashboard for marketplace sellers. Sellers can connect shops, configure stock and price alerts, and customize review response settings.

## Development and builds

Install dependencies with `npm ci`. Run `npm run dev` for the app with authentication and the live API. Run `npm run lint` to check the code.

| Mode | Build | Output | Local preview |
| --- | --- | --- | --- |
| Live | `npm run build` | `dist/` | `npm run preview` |
| Demo | `npm run build:demo` | `dist/demo/` | `npm run preview -- --outDir dist/demo` |

For separate deployments, publish the live build before building the demo. The live build clears `dist/`, including any previous demo. To keep both builds locally, build live first and demo second. Serve each output directory as its own site root.

## Presentation demo

Run `npm run demo` and open the URL printed by Vite. Use **My shops** in the header or go directly to `/shops`. Shop settings, onboarding and account settings are accessible without signing in. Shops, alerts and AI settings can be edited locally and reset when the page is reloaded.

Use `npm run build:demo` to create a static demo in `dist/demo`. Upload that folder to Netlify Drop. The build includes a `_redirects` file so links such as `/shops/1` work when opened directly. On other hosts, serve the folder as the site root with an SPA fallback to `index.html`.
