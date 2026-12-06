# Methodology

## 1. Spatial baseline

Use a projected equal-area coordinate reference system for grid construction and area calculations. Create nominal 1,000 m square cells intersecting India's land geometry. Retain a stable cell identifier derived from the grid origin and integer row/column indices. Boundary cells clipped by coastlines or international borders retain their true land area; do not pretend they are full square kilometres.

The grid is an analytical tessellation, not a proposal to split electoral rolls or administrative services into 1 km blocks. Population and electorate counts are allocated from the finest reliable source available, with uncertainty recorded.

## 2. Independent electoral layers

Maintain separate polygon layers and cell assignments for:
- Lok Sabha constituencies.
- State/UT Legislative Assembly constituencies.

Never infer an MP change from an MLA change or vice versa. Run the switching algorithm independently on each layer. Validate that each cell has at most one valid assignment per electoral layer and that assignments respect state/UT and statutory constraints.

## 3. Eligibility and two-layer classification

For each constituency map, construct cell adjacency using edge-sharing as the primary definition. Corner-touching cells are not automatically treated as connected. Identify:
- Interior cells: not eligible.
- Layer 1: cells touching an existing constituency boundary and eligible for a move to an adjacent constituency.
- Layer 2: immediately inward cells adjacent to Layer 1 and eligible only conditionally.

The two-layer rule is evaluated per contiguous boundary interface and proposed destination. A Layer 2 cell may move only when the relevant Layer 1 interface has approved the same outward movement. This avoids treating a distant or unrelated Layer 1 approval as permission.

## 4. Vote model

For each eligible cell and cycle:
- Registered electorate is estimated from the population/electorate data and an explicit age/registration model.
- Turnout is drawn from a configurable distribution or set to a scenario value.
- A preference event is generated with probability p_switch.
- Conditional on a preference event, support is drawn from a configurable distribution; it is not assumed that the preference event guarantees approval.
- A switch passes only when turnout is at least the minimum (initially 50%) and the required share of valid votes supports the destination (initially 75% MP, 50% MLA).
- Invalid/blank ballots are tracked separately if source assumptions support them.

A 10% switching probability is a scenario parameter, not an empirical estimate. Report sensitivity ranges rather than a single point estimate.

## 5. Contiguity and reassignment

A candidate destination must be an edge-adjacent constituency at the relevant boundary interface. After all proposed changes in a cycle are evaluated, validate that every constituency remains connected. Resolve conflicting claims and simultaneous moves deterministically using a documented priority rule or reject the conflicting batch. Do not allow isolated enclaves, cross-state moves, or unapproved interior-cell movement.

## 6. Demographic evolution

Project population by age/sex/state or finer spatial units only to the extent supported by source data. Use scenario-based fertility, mortality and migration assumptions. Downscale totals to cells using built-up land, settlement footprints and observed population grids. Do not extrapolate one national growth rate across all cells. Beyond official projection horizons, label results as exploratory scenarios with widening uncertainty.

## 7. Monte Carlo design

Each run records:
- Master seed and per-run seed.
- Data vintage and checksums.
- Parameter configuration.
- Model version.
- Cycle-by-cycle outcomes.

Use common random numbers when comparing scenarios where possible. Report medians, quantiles and confidence/Monte Carlo intervals. Test convergence by increasing run count and comparing key metric estimates.

## 8. Evaluation

Compare at least:
1. Frozen baseline boundaries.
2. Proposed two-layer participatory mechanism.
3. One-layer mechanism.
4. Unrestricted eligible-cell switching (counterfactual).

Metrics include area and population turnover, number of affected constituencies, edge changes, connected-component count, compactness, population deviation, successful-vote share, turnout failure share and concentration of changes.

## 9. Validation

Validate geometry, coordinate reference systems, topology, cell assignment coverage, state containment, constituency connectivity, population mass conservation, deterministic reproducibility and edge cases (coastal cells, enclaves, zero-population cells, missing electorate data and simultaneous conflicting switches).
