import assert from "node:assert/strict";
import http from "node:http";
import { test } from "node:test";

import { fetchSoak } from "../src/remote.mjs";

// Starts a stand-in HTTP server for one test, yielding its base URL, and closes it afterwards.
async function withServer(t, handler) {
  const server = http.createServer(handler);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const { port } = server.address();
  return `http://127.0.0.1:${port}/`;
}

test("resolves the soak duration from a successful JSON response", async (t) => {
  const url = await withServer(t, (req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ soak: "5m" }));
  });
  assert.equal(await fetchSoak(url), 300_000);
});

test("returns null for a non-OK response", async (t) => {
  const url = await withServer(t, (req, res) => {
    res.writeHead(500);
    res.end("internal error");
  });
  assert.equal(await fetchSoak(url), null);
});

test("returns null for a non-JSON body", async (t) => {
  const url = await withServer(t, (req, res) => {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("not json");
  });
  assert.equal(await fetchSoak(url), null);
});

test("returns null for an invalid soak value", async (t) => {
  const url = await withServer(t, (req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ soak: "notaduration" }));
  });
  assert.equal(await fetchSoak(url), null);
});

test("returns null when the soak field is missing", async (t) => {
  const url = await withServer(t, (req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({}));
  });
  assert.equal(await fetchSoak(url), null);
});
