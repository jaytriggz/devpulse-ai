import express, { type Request, type Response } from "express";

// This type is the contract for the JSON returned by GET /health.
type HealthResponse = {
  status: "ok";
  service: "devpulse-ai-server";
  timestamp: string;
};

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.get("/health", (_request: Request, response: Response<HealthResponse>): void => {
  const health: HealthResponse = {
    status: "ok",
    service: "devpulse-ai-server",
    timestamp: new Date().toISOString(),
  };

  response.json(health);
});

app.listen(port, () => {
  console.log(`DevPulse AI server listening on http://localhost:${port}`);
});
