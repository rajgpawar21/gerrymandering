# Research objective

## Question

How would India's electoral geography evolve between 2026 and 2226 under a participatory, cell-based constituency-boundary adjustment mechanism, and how sensitive are the results to switching propensity, turnout, approval thresholds, demographic change and spatial constraints?

## Scope

The model treats Lok Sabha and State Legislative Assembly geography as independent electoral systems. Both are represented on a shared analytical grid, but each has its own constituency assignment, eligible boundary cells, vote events and switching history.

## User-defined mechanism encoded as the initial specification

- Analytical grid: nominal 1 km × 1 km cells.
- Eligibility: cells on the boundary and the immediately inward layer only.
- Voting unit: the entire eligible cell votes collectively.
- Minimum turnout: 50% of registered electors.
- Approval: 75% of valid votes cast for MP reassignment; 50% for MLA reassignment.
- Reassignment destination: an eligible adjacent constituency, subject to contiguity.
- Two-layer rule: an inward-layer cell can switch only if the relevant outer boundary layer has approved the same outward movement. If the outer layer rejects, the inward layer cannot switch.
- Electoral systems: MP and MLA decisions are independent.
- Simulation horizon: 2026–2226.
- Initial cycle interval: 10 years as a modelling convention, adjustable in sensitivity analysis.
- Initial switching preference probability: 10% per eligible cell per cycle, explicitly a hypothetical input.

## Research questions

1. How much boundary turnover occurs under different parameter combinations?
2. Does the two-layer rule reduce fragmentation relative to unconstrained switching?
3. How do population-weighted reassignment and settlement growth vary spatially?
4. Do MP and MLA geographies evolve differently under different approval thresholds?
5. How robust are results to turnout, migration, demographic uncertainty and spatial resolution?
6. Which conclusions are robust across Monte Carlo runs, and which are assumption-sensitive?

## Non-claims

This model does not assume that the proposed system automatically eliminates gerrymandering, equalises the value of votes, or produces fair political outcomes. It studies specified spatial and procedural properties. Political influence, candidate behaviour, campaign finance, voter registration, legal review and institutional capacity require separate analysis.
