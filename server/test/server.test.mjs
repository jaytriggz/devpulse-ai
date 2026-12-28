import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { get } from "node:http";
import { createServer } from "node:net";
import test from "node:test";
import { fileURLToPath } from "node:url";

const serverDirectory = fileURLToPath(new URL("../", import.meta.url));
const entryPoint = fileURLToPath(new URL("../dist/index.js", import.meta.url));
const fixedDate = new URL("./fixed-date.mjs", import.meta.url).href;

async function freePort() {
  const probe = createServer();
  probe.listen(0, "127.0.0.1");
  await once(probe, "listening");

  const address = probe.address();
  assert.ok(address && typeof address !== "string");
  const port = address.port;

  const closed = once(probe, "close");
  probe.close();
  await closed;
  return port;
}

async function requestWhenReady(url, child) {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (child.exitCode !== null) {
      throw new Error(`Server exited with code ${child.exitCode} before listening`);
    }

    try {
      return await fetch(url);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  }

  throw new Error("Server did not start within the test timeout");
}

function conditionalGet(url, etag) {
  return new Promise((resolve, reject) => {
    get(url, { headers: { "If-None-Match": etag ?? 'W/"unused"' } }, (response) => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => { body += chunk; });
      response.on("end", () => resolve({ status: response.statusCode, body }));
    }).on("error", reject);
  });
}

test("rejects an empty PORT instead of claiming to listen on port 0", () => {
  const result = spawnSync(process.execPath, [entryPoint], {
    cwd: serverDirectory,
    env: { ...process.env, PORT: "" },
    encoding: "utf8",
    timeout: 1000,
  });

  assert.equal(result.status, 1, result.stdout || result.stderr);
  assert.match(result.stderr, /PORT must be an integer between 1 and 65535/);
});

test("GET /health returns fresh JSON even for a conditional request", async (context) => {
  const port = await freePort();
  const child = spawn(process.execPath, ["--import", fixedDate, entryPoint], {
    cwd: serverDirectory,
    env: { ...process.env, PORT: String(port) },
    stdio: "ignore",
  });

  context.after(() => child.kill());

  const url = `http://127.0.0.1:${port}/health`;
  const first = await requestWhenReady(url, child);
  const etag = first.headers.get("etag");
  const second = await conditionalGet(url, etag);

  assert.equal(first.status, 200);
  assert.equal(second.status, 200, "A health check should include JSON, not a 304 response");
  assert.equal(first.headers.get("cache-control"), "no-store");
  assert.equal(first.headers.get("etag"), null);
  assert.deepEqual(JSON.parse(second.body), {
    status: "ok",
    service: "devpulse-ai-server",
    timestamp: "2026-01-01T00:00:00.000Z",
  });
});
