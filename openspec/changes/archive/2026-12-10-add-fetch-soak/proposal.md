## Why

Soak values currently only come from local configuration. The loop needs a way to read a
soak duration published remotely (e.g. by a profile service), so a stage can fetch the
current soak over HTTP instead of hard-coding it.

## What Changes

- Add `src/remote.mjs` exporting `async fetchSoak(url)`.
- `fetchSoak` performs a `GET` request against `url` using the global `fetch`.
- It expects a JSON body shaped like `{ "soak": "5m" }` and returns `parse(soak)` from
  `src/duration.mjs`.
- It returns `null` when the request fails (network error or non-OK response), when the
  body is not valid JSON, or when the `soak` value is not a duration `parse` accepts.

## Capabilities

### New Capabilities
- `remote-soak`: fetching a soak duration from a URL over HTTP, delegating parsing to the
  existing duration format.

### Modified Capabilities
(none)

## Impact

- New file `src/remote.mjs`.
- New test `test/remote.test.mjs` exercising `fetchSoak` against a local HTTP server
  stand-in (no real network access).
