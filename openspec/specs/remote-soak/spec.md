# remote-soak Specification

## Purpose
Lets a stage read the soak duration for a profile from a remote HTTP endpoint instead of
only from local configuration, reusing the existing duration format.
## Requirements
### Requirement: Fetch a soak duration from a URL
The system SHALL provide an async function that performs an HTTP `GET` against a given
URL, expects a JSON body of the shape `{ "soak": <duration-string> }`, and returns the
parsed duration in milliseconds using the existing duration format.

#### Scenario: Successful fetch
- **WHEN** the URL responds with a JSON body `{ "soak": "5m" }`
- **THEN** the function resolves to `300000` (five minutes in milliseconds)

#### Scenario: Request fails
- **WHEN** the request cannot be completed (network error or a non-OK HTTP status)
- **THEN** the function resolves to `null`

#### Scenario: Body is not JSON
- **WHEN** the response body cannot be parsed as JSON
- **THEN** the function resolves to `null`

#### Scenario: Soak value is not a valid duration
- **WHEN** the response body parses as JSON but its `soak` value is not a duration the
  existing duration format accepts (missing, wrong type, or malformed)
- **THEN** the function resolves to `null`

