# DevPulse AI server

This folder contains a small Node.js and Express API written in TypeScript. It has one route: `GET /health`.

## Run locally

Use Node.js 20 or newer and npm. From `server/`:

```sh
npm install
npm run dev
```

Open `http://localhost:3001/health` or run `curl http://localhost:3001/health`. The response is JSON:

```json
{
  "status": "ok",
  "service": "devpulse-ai-server",
  "timestamp": "2026-12-25T12:00:00.000Z"
}
```

The timestamp above is an example. Each request gets the current time in ISO 8601 UTC format. Set `PORT` to an integer from 1 to 65535 to use a different port; leaving it unset uses 3001. An empty or invalid value stops startup with a clear error instead of silently choosing a random port.

Health responses use `Cache-Control: no-store` and have no ETag. This ensures a conditional health check still receives a fresh JSON body rather than a 304 response with no body.

## Check and build

```sh
npm run typecheck
npm run build
npm test
npm start
```

`dev` runs the TypeScript source and restarts on edits. `typecheck` checks types without producing files. `build` compiles `src/` into ignored `dist/`. `test` builds and checks port validation and the HTTP response. `start` runs the compiled JavaScript, so build first.

## File notes

- `package.json` lists Express, TypeScript tooling, the Node.js requirement, and the commands above.
- `tsconfig.json` turns on strict checking and tells TypeScript where to read and write files.
- `src/index.ts` creates the Express app, validates the port, defines the `HealthResponse` shape, sends uncached JSON from `/health`, and listens on port 3001 by default.
- `test/server.test.mjs` starts the compiled server and tests the two behaviors above. `test/fixed-date.mjs` makes the cache test deterministic.
- `package-lock.json` records the exact installed dependency versions for repeatable installs.
