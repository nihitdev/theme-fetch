# Success metrics

Review these measures monthly and after major Discord updates.

## Engineering

- 100% of pull requests pass `npm run check`.
- Zero generated-build drift incidents.
- 100% of contracted variables are declared.
- All 12 critical visual surfaces have an explicit verification result for
  broad layout changes.
- Build failures are detected within 10 minutes by CI.

## Reliability

- Core breakage acknowledged within 24 hours.
- Critical fixes targeted within 72 hours.
- Fewer than one significant regression per stable release.
- Reopened visual bugs below 10%.

## User outcomes

Survey readability, navigation clarity, consistency, terminal identity,
configuration ease, and perceived performance on a five-point scale. Target an
average of 4.2, no critical surface below 3.8, and 80% preference for a revised
design in paired comparisons.

## Repository health

- More than 80% of bug reports contain reproduction details.
- Median first response under three days.
- More than 90% of issues correctly routed to Shellcord or midnight.
- Monthly or compatibility-driven stable releases.

`npm run metrics` reports build size, selector blocks, `!important` usage,
custom-property declarations, and generated Discord class count. Establish
budgets only after collecting several representative baselines.
