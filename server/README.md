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

The timestamp above is an example. Each request gets the current time in ISO 8601 UTC format. Set the `PORT` environment variable to use a different port.

## Check and build

```sh
npm run typecheck
npm run build
npm start
```

`dev` runs the TypeScript source and restarts on edits. `typecheck` checks types without producing files. `build` compiles `src/` into ignored `dist/`. `start` runs the compiled JavaScript, so build first.

## File notes

- `package.json` lists Express, TypeScript tooling, the Node.js requirement, and the commands above.
- `tsconfig.json` turns on strict checking and tells TypeScript where to read and write files.
- `src/index.ts` creates the Express app, defines the `HealthResponse` shape, sends JSON from `/health`, and listens on port 3001 by default.
- `package-lock.json` records the exact installed dependency versions for repeatable installs.
