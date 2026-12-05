# Museum of Small Disasters

Curate a three-piece exhibition of everyday mishaps.

[Open the live demo](https://kiskiscat-museum-of-small-disasters.tuftedcacao7.chatgpt.site)

![Museum of Small Disasters running in Chromium](docs/preview.png)

## Curate a room

Name your exhibition and select three objects. Deselect an object to free a place for another. Open the exhibition and follow Gallery entrance for the visitor view.

## Run locally

Tested with Node.js 26.12 and pnpm 12.15. Run these commands from the repository root in PowerShell.

```powershell
pnpm install --frozen-lockfile
Copy-Item .env.example .env
pnpm dev
```

Open [the local app](http://127.0.0.1:5319/). On macOS or Linux, use `cp .env.example .env` for the one-time configuration step. `pnpm dev` generates the Prisma client, applies the checked-in migration, compiles NestJS and starts Vite. Its local API listens on port 4319. Restart the dev command after editing server code.

The first run creates `prisma/local.db`. The exhibit catalogue is included in the repository. The opening action creates the demonstration data for a new session. All sample content ships with the repository.

## How it works

A catalogue supplies the object labels. The server validates exactly three distinct indices and saves their order with the exhibition title. Start with [shared/collection.ts](shared/collection.ts). The schema and initial migration are under [prisma](prisma), and the [controller](server/controller.ts) defines the HTTP operations.

## Checks

Catalogue tests reject duplicate and unknown exhibits. The browser replaces an object and verifies the exhibition through its visitor link. Playwright runs the scenario at desktop width and at 375 pixels. Stop the development server before the browser check so its port is available.

```sh
pnpm db:setup
pnpm lint
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

`pnpm build` includes strict TypeScript checking. Playwright starts a local API and uses a separate `prisma/e2e.db` file. Individual component checks are in [tests](tests), and the browser journey is in [e2e/session.spec.ts](e2e/session.spec.ts).

## Scope

Five catalogue objects and three places per show. A published selection is a saved snapshot.

React · Vite · TypeScript · NestJS · Prisma · SQLite. The heading typeface is Gloock, distributed locally under the [SIL Open Font License](public/fonts/OFL.txt). Code style follows selected naming and typing conventions from the [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html).

## Public deployment

The hosted demo runs as a Cloudflare Worker on Sites. D1 stores the shared room data across visits and deployments. The Worker serves the Vite build and implements the same room API as the local NestJS server. The local setup above uses Prisma and SQLite.

Run `pnpm build:site` to build the Worker and its embedded assets. The hosted database schema is in [hosting/schema.ts](hosting/schema.ts), with its versioned migrations under [drizzle](drizzle).
