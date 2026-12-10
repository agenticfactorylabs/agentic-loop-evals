# Architecture

Small on purpose: this repository exists to exercise the branch-chain strategy, not to be
an application.

- `src/duration.mjs`: parses and formats soak durations (`5m`, `2h`, `1d`, ...).
- `src/remote.mjs`: fetches a soak duration from a URL, delegating parsing to `duration.mjs`.

Each module has its matching test file under `test/`.
