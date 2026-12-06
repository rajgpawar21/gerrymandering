# Data sources and provenance

This register distinguishes source discovery from integration and validation. A public file is not automatically an authoritative legal boundary.

## Electoral geometry

| Layer | Dataset | Reference vintage / coverage | Licence / caveat | Status |
|---|---|---|---|---|
| Lok Sabha | [India Geodata: DataMeet national 2019 simplified GeoJSON](https://github.com/yashveeeeeeer/india-geodata/tree/main/data/electoral/parliamentary-constituencies/national) | 2019 national PC map | DataMeet CC BY 4.0 as described by source repository; verify attribution at each release | Loaded by web map |
| Lok Sabha legal changes | [Election Commission of India delimitation portal](https://www.eci.gov.in/delimitation/) | Includes Assam 2023 and Jammu & Kashmir 2020 commission publications | Official orders and maps should take precedence for legal interpretation | Reference material; not yet harmonised into national GIS |
| Assembly pilot | [India Electoral Boundaries / Whistling Citizen](https://github.com/Marma-Fintech-Organization/india-electoral-boundaries) | Karnataka, 224 numbered AC files in current map loader | CC BY-SA 4.0; maintainers explicitly warn data is not authoritative and may contain approximate boundaries / incomplete attributes | Loaded as a provisional state pilot |
| Broader Assembly coverage | [India Geodata assembly catalogue](https://github.com/yashveeeeeeer/india-geodata/tree/main/data/electoral/assembly-constituencies) | National DataMeet and ECI state-wise source inventory | Source-specific terms and vintages vary | Not yet integrated |

## Demography and election data

| Dataset | Intended use | Preferred source | Integration status |
|---|---|---|---|
| Census population | Demographic calibration | Census of India | Not integrated |
| Gridded population | Spatial downscaling | WorldPop / GHSL | Candidate sources; licence and vintage verification pending |
| Built-up and settlement footprints | Urbanisation and population allocation | GHSL | Candidate source |
| Population projections | Medium-term demographic scenarios | Official national/state projections and UN WPP | Not integrated |
| Electorate and turnout | Turnout calibration | Election Commission of India statistical reports | Not integrated |

## Map interpretation

The Lok Sabha map loads a 2019 reference geometry and therefore does not represent a fully harmonised post-2024 legal national layer. The ECI has separate delimitation materials for Assam and Jammu & Kashmir; these must be reconciled before describing the map as current legal geography.

The Assembly view is a Karnataka pilot based on community-maintained GeoJSON. Its publisher explicitly states that the boundaries are not authoritative and may be approximate. It is useful for interface development and visual exploration only.

Amber overlays are seeded, small visual offsets drawn from sampled exact shared polygon edges. They illustrate where a hypothetical boundary adjustment could be explored; they are not approved transfers and do not alter polygon ownership. Exact-edge matching can miss shared borders whose vertex segmentation differs between source polygons, and the offset is not a legal or area-preserving boundary construction.

## Data governance

- Preserve raw files unchanged and record retrieval date, version, licence, CRS, coverage, processing script and checksum.
- Prefer official ECI / Delimitation Commission legal definitions for final boundary claims.
- Do not silently substitute community maps for legal constituency boundaries.
- Do not publish personal voter-level data.
- Record uncertainty introduced by areal interpolation and topology repair.
