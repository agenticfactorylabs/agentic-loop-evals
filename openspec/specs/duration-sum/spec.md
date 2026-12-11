# duration-sum Specification

## Purpose
Lets callers combine several durations written the way `parse` and `format` already read and
write them into a single total duration string.
## Requirements
### Requirement: Sum parsed durations
The system SHALL export an `add(...values)` function from `src/duration.mjs` that parses each
value with `parse`, sums the resulting millisecond values, and returns the total formatted with
`format`.

#### Scenario: Summing two durations in different units
- **WHEN** `add("1h", "30m")` is called
- **THEN** it returns `"90m"`

#### Scenario: Summing durations in the same unit
- **WHEN** `add("1d", "1d")` is called
- **THEN** it returns `"2d"`

### Requirement: Reject invalid input
The system SHALL return `null` from `add` when any given value is not a duration that `parse`
accepts, or when no values are given at all.

#### Scenario: One value is not a valid duration
- **WHEN** `add("1h", "nope")` is called
- **THEN** it returns `null`

#### Scenario: No values given
- **WHEN** `add()` is called
- **THEN** it returns `null`

