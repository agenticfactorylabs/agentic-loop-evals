## 1. Implementation

- [x] 1.1 Export `UNITS` as a named, frozen constant from `src/duration.mjs` (`Object.freeze`), keeping `parse` and `format` using the same table <!-- agent: fullstack-engineer.fast, depends_on: [], touches: [src/duration.mjs] -->

## 2. Tests

- [x] 2.1 Add test coverage in `test/duration.test.mjs` asserting `Object.isFrozen(UNITS)` is `true` and `UNITS.h` is `3_600_000` <!-- agent: fullstack-engineer.fast, depends_on: [1.1], touches: [test/duration.test.mjs] -->
