## Why

`src/duration.mjs` can parse a duration string and format milliseconds back into one, but there
is no way to combine several durations into a total. Issue #163 asks for a small `add` helper so
callers can sum durations the way they already parse and format them.

## What Changes

- Add `add(...values)` to `src/duration.mjs`: parses each value with `parse`, sums the resulting
  milliseconds, and formats the total with `format`.
- `add("1h", "30m")` returns `"90m"`; `add("1d", "1d")` returns `"2d"`.
- Returns `null` when any value is not a duration `parse` accepts, or when no values are given.
- Export `add` alongside the existing `parse` and `format` exports.

## Capabilities

### New Capabilities
- `duration-sum`: summing one or more parsed durations into a single formatted duration.

### Modified Capabilities
(none)

## Impact

- `src/duration.mjs`: new exported function `add`.
- `test/duration.test.mjs`: new tests covering summation and the `null` cases.
