# DevPulse AI

DevPulse AI is a workspace for a developer activity dashboard and small AI experiments that turn project signals into useful insights. One planned lab explores generative AI for code generation.

## Planned stack

- `client/`: React, TypeScript, and Vite for the interface
- `server/`: Node.js and Express for the API
- `labs/`: Python notebooks and scripts for experiments

## Local run plan

The server now runs locally: from `server/`, run `npm install` and `npm run dev`, then visit `http://localhost:3001/health`. See `server/README.md` for details. The client and labs are still placeholders. Store local secrets in `.env` files, which Git ignores.
