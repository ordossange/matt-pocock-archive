# Review Policy

Who reviews which decisions, and whether the review **blocks** the merge or comes **after** it.

## Default

- Every decision: @mattpocock reviews it.
- One-way doors: the review blocks the merge.
- Two-way doors: the review may come after the merge.

## Merging

- A PR may merge once its one-way-door decisions are reviewed and the checks pass.

## Contributors

- Anyone may comment on a decision, or open an issue proposing one. A proposal is labelled `undecided` until it is reviewed.

## Per repo

### repo/cookout

- An agent lands its own PR once `pnpm check` passes, with no review; Matt reviews each decision after the merge (cookout-decisions#52, confirmed by Matt in #112).
