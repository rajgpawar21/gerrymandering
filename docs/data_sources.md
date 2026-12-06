# Data sources and provenance plan

This file is a living register. A source is not considered integrated merely because it is listed here. Record retrieval date, version, licence, spatial coverage, coordinate reference system, processing script and checksum before use.

| Dataset | Intended use | Preferred source | Integration status |
|---|---|---|---|
| Parliamentary constituency boundaries | MP baseline | Election Commission of India / official delimitation publications | Not yet downloaded/validated |
| Assembly constituency boundaries | MLA baseline | Election Commission of India / official delimitation publications | Not yet downloaded/validated |
| State and district boundaries | Geographic validation | Survey of India / official government sources | Not yet downloaded/validated |
| Census population | Demographic calibration | Census of India | Source catalogue identified; files not yet integrated |
| Gridded population | Spatial downscaling | WorldPop / GHSL | Candidate sources; licensing and vintages to verify |
| Built-up and settlement footprints | Urbanisation and population allocation | GHSL | Candidate source |
| Population projections | Medium-term demographic scenarios | Official national/state projections and UN WPP | Horizon and methodology to document |
| Elections and electorate | Turnout and registered-voter calibration | Election Commission of India statistical reports | Not yet integrated |

## Data governance

- Prefer official boundary datasets for legal constituency definitions.
- Open community datasets may be used for prototyping and cross-checking, not silently substituted for legal boundaries.
- Preserve raw files unchanged and store metadata/manifests.
- Respect dataset licences and redistribution restrictions.
- Do not publish personal voter-level data.
- Record all transformations and uncertainty introduced by areal interpolation.
