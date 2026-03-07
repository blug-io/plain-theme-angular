# Plain Theme Angular (SSR)

Angular SSR implementation of the Blug plain theme.

This app is intentionally built as a framework port of the HTML templates in:

- [plain-theme](https://github.com/blug-io/plain-theme)

## What This App Includes

- Angular 21 standalone app
- SSR via `@angular/ssr` + Express (`src/server.ts`)
- Theme-like routes:
  - `/`
  - `/articles`
  - `/articles/:id`
  - `/categories`
  - `/categories/:id`
  - `/tags`
  - `/tags/:id`
  - `/about`
- Blug SDK integration using npm package [`@blug-io/sdk`](https://www.npmjs.com/package/@blug-io/sdk)
- API key handling on the server only
- Top-level article-body styling contract via `.article-content`

## Architecture

## API access pattern

1. Browser/SSR pages call local server endpoints (`/api/articles`, `/api/tags`, etc.).
2. Express handlers in `src/server.ts` call Blug through [`@blug-io/sdk`](https://www.npmjs.com/package/@blug-io/sdk).
3. API key is read from environment variables on the server.

This keeps `BLUG_API_KEY` off the client runtime. You can find more details on the API endpoints exposed by the Blug API in the [Blug documentation](https://docs.blug.io)

## Important Files

- `src/server.ts`: SSR server + SDK-backed API endpoints
- `src/app/core/theme-api.service.ts`: frontend data client for local `/api/*`
- `src/styles.css`: global style contract including `.article-content`
- `src/app/app.routes.ts`: route definitions

## Environment Variables

Create env vars before running SSR:

- `BLUG_API_KEY` (required)
- `BLUG_API_BASE_URL` (optional, default: `https://api.blug.io`)
- `PORT` (optional, default: `4000`)

Example:

```bash
export BLUG_API_KEY="your_key_here"
export BLUG_API_BASE_URL="https://api.blug.io"
```

## Install

```bash
npm install
```

## Run (dev)

```bash
npm start
```

## Build

```bash
npm run build
```

## Run SSR build output

```bash
npm run serve:ssr:plain-theme-angular
```

## Tests

```bash
npm test
```

Current tests cover:

- data service request wiring (`ThemeApiService`)
- root app rendering/navigation presence

## Notes

- Tailwind styling is consumed via CDN script in `src/index.html`, matching the plain template strategy.
- Route links use IDs (`uuid`) for detail pages to align with SDK retrieval methods.
