# India Electoral Geography Lab

A reproducible research project studying participatory constituency-boundary adjustment in India and its long-run spatial consequences (2026–2226).

The research combines electoral geography, a proposed 1 km × 1 km analytical grid, a two-layer boundary-switching mechanism, demographic scenarios and Monte Carlo simulation. Outputs distinguish observed data, derived estimates and hypothetical assumptions.

## Interactive website

**https://rajgpawar21.github.io/gerrymandering/**

The web interface now loads real-source constituency polygons:
- Lok Sabha: national 2019 DataMeet simplified GeoJSON, catalogued by India Geodata.
- Assembly: Karnataka pilot from the community-maintained India Electoral Boundaries project.

These are not yet a fully validated, legally current national boundary database. The ECI's Assam and Jammu & Kashmir delimitation materials need to be harmonised with the national parliamentary layer. The Assembly pilot publisher warns that its boundaries may be approximate and are not authoritative. See [data provenance](docs/data_sources.md).

## Interactive model

- Separate Lok Sabha and Assembly scenario settings.
- Seeded 1,000-run Monte Carlo experiment (default seed 42).
- Adjustable preference probability, turnout gate, approval threshold, cycle interval and year.
- Three neutral A/B/C multipliers. They remain generic until their substantive definitions are agreed and documented.
- Median and 10th–90th percentile fan chart over the 2026–2226 horizon.
- Amber map overlays are seeded visual offsets from sampled exact shared polygon edges. They illustrate candidate interfaces only; they are not legal, area-preserving boundary constructions and do not modify polygon ownership.

The browser simulation is an abstract eligible-opportunity model. It is not yet a spatially resolved 1 km grid simulation, does not yet incorporate real electorate counts, and does not enforce polygon contiguity after a transfer. Its 1,000 runs provide parameter-conditional uncertainty, not forecasts of actual constituency changes.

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
- `web/`: interactive map and scenario explorer.
- `.github/workflows/`: GitHub Pages deployment workflow.

## Interpretation and limitations

The 200-year outputs are scenario simulations, not predictions. A 10% switching probability is an adjustable hypothetical input, not an empirically established rate. Seed 42 controls reproducibility and is not a probability. Factors A/B/C are generic multipliers with default value 1.0; no substantive interpretation is assigned to them yet.

The map currently combines different vintages and source qualities. It must not be used as a legal map or to infer precise current constituency membership. Before full national simulation, the project needs verified legal polygons, a harmonised 2024 baseline, validated adjacency and topology, a 1 km equal-area grid, population/electorate weights, and explicit demographic assumptions.

## Reproducibility

The browser simulation uses deterministic per-run seeds derived from the master seed. The Python switching prototype uses explicit random seeds. Future national runs will record seeds, parameter configurations, model version, data vintages and checksums. See `docs/` before interpreting any scenario output.
