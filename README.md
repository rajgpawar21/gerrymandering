# India Electoral Geography Lab

A reproducible research project studying participatory constituency-boundary adjustment in India and its long-run spatial consequences (2026–2226).

The research combines electoral geography, a 1 km × 1 km analytical grid, a two-layer boundary-switching mechanism, demographic scenarios and Monte Carlo simulation. Outputs will distinguish observed data, calibrated estimates and hypothetical assumptions.

**Status:** Research design and implementation are under development.

## Research scope

- Independent Lok Sabha and State Legislative Assembly boundary simulations.
- A common 1 km × 1 km analytical grid, with explicit treatment of partial cells, coastlines and uninhabited areas.
- Boundary cells and the immediately inward layer as the only eligible cells.
- Collective cell-level voting, with a 50% minimum turnout requirement.
- Initial approval thresholds: 75% of valid votes for MP boundary changes and 50% for MLA boundary changes.
- Two-layer conditional switching, adjacency and geographical continuity safeguards.
- Demographic, migration and urbanisation scenarios through 2226.
- Reproducible Monte Carlo analysis, sensitivity tests and comparison with alternative boundary rules.

## Interactive website

**Under development.** The verified GitHub Pages URL will be added after implementation, deployment and browser QA.

## Interpretation and limitations

The 200-year outputs are scenario simulations, not predictions. A 10% switching probability is an adjustable hypothetical input, not an empirically established rate. The model will not claim that the mechanism eliminates gerrymandering or guarantees equal voting power. Those claims require separate empirical and institutional evaluation.

## Research documentation

The `docs/` directory will contain the research objective, mathematical framework, methodology, assumptions, limitations, data dictionary and data provenance.

## Reproducibility

All stochastic runs will use recorded seeds and versioned parameters. Data licences, vintages, geographic coverage and processing steps will be documented before datasets are incorporated.
