import express, { type Request, type Response } from "express";

// This type is the contract for the JSON returned by GET /health.
type HealthResponse = {
  status: "ok";
  service: "devpulse-ai-server";
  timestamp: string;
};

const app = express();
app.disable("etag");

function parsePort(value: string | undefined): number {
  if (value === undefined) {
    return 3001;
  }

  const port = Number(value);
  if (!/^\d+$/.test(value) || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }

  return port;
}

const port = parsePort(process.env.PORT);

app.get("/health", (_request: Request, response: Response<HealthResponse>): void => {
  const health: HealthResponse = {
    status: "ok",
    service: "devpulse-ai-server",
    timestamp: new Date().toISOString(),
  };

  response.set("Cache-Control", "no-store");
  response.json(health);
});

app.listen(port, () => {
  console.log(`DevPulse AI server listening on http://localhost:${port}`);
});
