# Mathematical framework (initial specification)

## Notation

Let c index grid cells, k index election cycles, and e denote electoral layer (MP or MLA). Let z(c,e,k) be the constituency assignment of cell c at cycle k.

## Eligibility

Let B(c,e,k)=1 if cell c is an eligible boundary cell (Layer 1), and I(c,e,k)=1 if it is immediately inward (Layer 2). Interior cells have both values zero.

## Turnout condition

Let R(c,e,k) be registered electors and V(c,e,k) be valid ballots. Turnout is T=ballots cast / R. A proposed move is ineligible for approval if T < 0.50.

## Approval condition

Let Y(c,d,e,k) be valid votes in favour of moving cell c to adjacent destination constituency d. Let V be total valid votes. Approval share A=Y/V.

Initial thresholds:
- MP: A >= 0.75.
- MLA: A >= 0.50.

The destination must be geographically eligible and adjacent.

## Two-layer condition

A Layer 2 move is permitted only if the relevant Layer 1 interface has approved the same outward reassignment in that cycle. Layer 2 must then independently satisfy turnout and approval conditions. Layer 1 rejection blocks the associated Layer 2 move.

## Preference-event probability

Let p_e be the per-cycle probability that an eligible cell generates a pro-switch preference event. The initial exploratory scenario may set p_e=0.10. This is not an observed rate. Preference strength, turnout and approval are separately modelled.

## Monte Carlo summaries

For metric M across N simulation runs, report median and quantiles (e.g. 5th, 50th and 95th percentiles). Report Monte Carlo standard error where appropriate. Compare scenario distributions using common random seeds and paired differences.

## Population-weighted turnover

For cells whose assignment changes between baseline and cycle k, calculate:
- Cell share changed.
- Land-area share changed.
- Baseline-population share affected.
- Current-population share affected.

These measures must not be conflated: one rural cell and one dense urban cell have equal area but very different population.
