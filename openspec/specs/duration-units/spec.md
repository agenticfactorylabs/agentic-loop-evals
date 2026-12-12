# duration-units Specification

## Purpose
Exposes the unit-size table that `src/duration.mjs` uses internally, so other modules can read
the same sizes without redeclaring them or risking divergence.
## Requirements
### Requirement: `UNITS` is exported and frozen
`src/duration.mjs` SHALL export a named constant `UNITS` mapping each supported unit letter
(`s`, `m`, `h`, `d`, `w`) to its size in milliseconds, and the exported object SHALL be frozen
so consumers cannot mutate it.

#### Scenario: UNITS is frozen
- **WHEN** another module imports `UNITS` from `src/duration.mjs`
- **THEN** `Object.isFrozen(UNITS)` is `true`

#### Scenario: UNITS.h is 3,600,000
- **WHEN** another module reads `UNITS.h`
- **THEN** the value is `3_600_000` (one hour in milliseconds)

