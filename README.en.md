# PixSat Go

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25428655.svg)](https://doi.org/10.5281/zenodo.25428655)

A web tool to **quickly search Landsat 4-9 and Sentinel-2 images** over an area of your choice, preview them and **export them as JPG or GeoTIFF**. Built for teachers who prepare a lesson or look for images to work on in [EduPixSat](https://edupixsat.grweb.fr/). No installation, no account, no API key. Interface in French, English, Spanish, Portuguese and Turkish.

Author: Gwenaël Régnier — contact: edupixsat@grweb.fr

**Try it online: <https://pixsatgo.grweb.fr/>** — source code: <https://github.com/gwenael-regnier/PixSatGo>

![PixSat Go: Sentinel-2 scene list and export of an area drawn over the Istanbul region, false colour](docs/capture-ecran.jpg)

*Sentinel-2A image of 5 September 2026, false colour, area drawn over the Istanbul region. Contains modified Copernicus Sentinel data 2026. Basemap © OpenStreetMap contributors.*

## What it does

- pan the map or search a place, then draw the study area;
- list available images over the area: Landsat 4 to 9 (since 1982) and Sentinel-2 (since 2015);
- filter by satellite, cloud cover and tile; merge same-day tiles;
- export the image over the drawn area as **JPG** or as a **16-bit WGS 84 GeoTIFF** (for EduPixSat);
- show night lights (VIIRS, NASA GIBS); save, name and reload the study area as GeoJSON.

## Use

Open `PixSatGo.html` in a recent browser. An Internet connection is required. To publish it, copy the file to any web server: there is nothing to build.

## Data credits

PixSat Go hosts no imagery: it queries public services (USGS Landsat via Microsoft Planetary Computer, Copernicus Sentinel-2 via Earth Search, NASA GIBS, OpenStreetMap). Data remain subject to their providers' terms. If you publish an exported Sentinel-2 image, add "Contains modified Copernicus Sentinel data [year]". See `THIRD-PARTY-NOTICES.md`.

## Licence

MIT License, © 2026 Gwenaël Régnier. See `LICENSE`.

## Cite this software

Régnier, G. (2026). *PixSat Go* (version 1.0.0) [Computer software]. https://doi.org/10.5281/zenodo.25428655

- DOI for all versions (preferred): [10.5281/zenodo.25428655](https://doi.org/10.5281/zenodo.25428655)
- DOI for version 1.0.0: [10.5281/zenodo.25428656](https://doi.org/10.5281/zenodo.25428656)

See also `CITATION.cff`.
