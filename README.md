# India Electoral Geography Lab

A reproducible research project studying participatory constituency-boundary adjustment in India and its long-run spatial consequences (2026–2226).

The research combines electoral geography, a 1 km × 1 km analytical grid, a two-layer boundary-switching mechanism, demographic scenarios and Monte Carlo simulation. Outputs distinguish observed data, derived estimates and hypothetical assumptions.

## Interactive website

Planned GitHub Pages URL: **https://rajgpawar21.github.io/gerrymandering/**. Deployment requires GitHub Pages to be enabled for this repository and a successful Pages workflow run. The current web interface is a functional parameter/rule demonstration using a schematic grid, not a live national constituency map.

## Research scope

- Independent Lok Sabha and State Legislative Assembly boundary simulations.
- A common 1 km × 1 km analytical grid, with explicit treatment of partial cells, coastlines and uninhabited areas.
- Boundary cells and the immediately inward layer as the only eligible cells.
- Collective cell-level voting, with a 50% minimum turnout requirement.
- Initial approval thresholds: 75% of valid votes for MP boundary changes and 50% for MLA boundary changes.
- Two-layer conditional switching, adjacency and geographical continuity safeguards.
- Demographic, migration and urbanisation scenarios through 2226.
- Reproducible Monte Carlo analysis, sensitivity tests and comparison with alternative boundary rules.

## Repository structure

- `docs/`: research objective, mathematical framework, methodology, assumptions and data provenance.
- `simulation/`: reproducible cell-level switching prototype.
- `tests/`: unit tests for turnout, approval, eligibility and reproducibility.
- `web/`: interactive research interface prototype.
- `.github/workflows/`: GitHub Pages deployment workflow.

## Interpretation and limitations

The 200-year outputs are scenario simulations, not predictions. A 10% switching probability is an adjustable hypothetical input, not an empirically established rate. The model does not claim that the mechanism eliminates gerrymandering or guarantees equal voting power. Those claims require separate empirical and institutional evaluation.

The current interface does not yet contain verified national constituency geometry, official gridded electorate data or completed national Monte Carlo results. These will be added only after data provenance, coverage, licensing and spatial validation have been checked.

## Reproducibility

The switching prototype uses explicit random seeds. Future national runs will record seeds, parameter configurations, model version, data vintages and checksums. See `docs/` before interpreting any scenario output.
