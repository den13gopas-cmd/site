# HeliWorld Hosting

## Cloudflare Pages

The frontend is deployed to Cloudflare Pages. The existing Express API and its JSON database must run separately on a Node.js host with persistent disk; Pages Functions forwards `/api/*` requests to it.

1. Connect this repository to Cloudflare Pages and set the project root directory to `heliworld-hosting`.
2. Set the build command to `bun install --frozen-lockfile && bun run build` and the output directory to `dist`.
3. Add `API_ORIGIN` to the Pages production and preview environment variables. Set it to the public origin of the API server, for example `https://api.example.com`, without a path.
4. Deploy the backend separately with Node.js 22.18 or newer. Set `NODE_ENV=production`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and a long random `ADMIN_SESSION_SECRET`. Set `GEMINI_API_KEY` if Gemini features are used.
5. Keep the backend's `data/` directory on persistent storage and run a single backend instance. The database is a local JSON file and is not suitable for ephemeral disks or multiple instances.

Cloudflare Pages hosts the static frontend and the API proxy only. It does not host this Express server or its local JSON database. Do not expose the backend directly to browsers; use the Pages proxy and HTTPS for the origin.

## Local Development

Install dependencies with `bun install`, then run `bun run dev`.