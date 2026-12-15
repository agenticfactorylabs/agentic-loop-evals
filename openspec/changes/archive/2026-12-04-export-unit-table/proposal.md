## Why

Other modules want the unit sizes `parse` and `format` already use internally, but
`src/duration.mjs` keeps that table private. Exporting it lets those modules reuse the same
sizes instead of re-declaring them, and freezing it stops any importer from mutating shared
state.

## What Changes

- Export `UNITS` from `src/duration.mjs` as a frozen object, so `parse` and `format` keep using
  the same table while other modules can read it.
- Add a test asserting `UNITS` is frozen (`Object.isFrozen`) and that `UNITS.h` is `3_600_000`.
- Nothing else changes: `parse` and `format` keep their existing behavior.

## Capabilities

### New Capabilities
- `duration-units`: the frozen unit-size table (`UNITS`) that `src/duration.mjs` exposes to
  other modules, alongside the existing `parse`/`format` behavior.

### Modified Capabilities

## Impact

- `src/duration.mjs`: add a named export for the existing `UNITS` constant, frozen with
  `Object.freeze`.
- `test/duration.test.mjs`: add a test covering the frozen export and the `h` unit size.
