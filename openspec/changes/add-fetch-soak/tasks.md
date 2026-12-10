## 1. Implementation

- [ ] 1.1 Add `src/remote.mjs` exporting `async fetchSoak(url)` that GETs `url` with the global `fetch`, expects a JSON body `{ "soak": <string> }`, and returns `parse(soak)` from `src/duration.mjs`, or `null` on request failure, non-JSON body, or an invalid duration value <!-- agent: fullstack-engineer.build, depends_on: [], touches: [src/remote.mjs] -->

## 2. Tests

- [ ] 2.1 Add `test/remote.test.mjs` covering `fetchSoak`: a successful fetch against a local HTTP server stand-in returning `{ "soak": "5m" }`, a failing/non-OK response, a non-JSON body, and a JSON body with an invalid `soak` value <!-- agent: fullstack-engineer.build, depends_on: [1.1], touches: [test/remote.test.mjs] -->
