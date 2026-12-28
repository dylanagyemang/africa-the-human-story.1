# Africa: The Human Story™

An interactive historical atlas of African peoples, civilizations, and archaeological sites. Modern borders are off by default and available for geographic orientation.

## Explore the atlas

Download or clone this repository and open [index.html](index.html) in a web browser. The atlas runs as a standalone webpage with no installation or build step.

The atlas database contains 2,161 timeline entries, 419 Peoples profiles, 459 book catalog records, and 87 preliminary archaeology catalog records. Search for a place, people, or topic to get started. Try the seasonal lake settlements at Nabta Playa, the Dufuna dugout canoe, early Ajami script writing at Bentyia, or the Akan Atlantic journeys.

- **Timeline** spans six eras, from Human Origins to Africa & the Modern World. Choose an era and drag the horizontal timeline to see records at the selected date. Use **Milestones** to filter by topic.
- **Peoples** covers historical communities and prehistoric archaeological profiles. Open a profile from the directory or select multiple peoples to compare their locations on the map.
- **Map** offers Standard, Satellite, and Terrain basemaps and a choice of a 2D map or a 3D globe. Use the color-coded legend to identify regions and **Layers** to show details such as modern borders, waterways, trade routes, and historical geography.
- **Guided journeys** connect related records through a series of stops, with branches for exploring linked topics.
- **Books & references** includes the book catalog, recommended Holocene reading, and sources linked to Timeline and Peoples. All 2,161 timeline entries and 419 Peoples profiles are indexed by at least one citation in this bibliography. Open a source's **Atlas topics** to find related records and profiles.

Coverage varies by region and era. Dates and mapped locations are approximate where indicated, and the map offers a separate layer for preliminary archaeological records. Cross-verifying a claim requires checking it against two independent published academic books.

Read [About the Atlas](about.html) for the editorial methodology and how to submit corrections.

## Contribute research

The `atlas-data` JSON block in `index.html` contains era definitions, historical entries, timeline milestones, and people profiles. When adding a record, include its date range, the basis for its mapped location, a source link, and any important uncertainty.

Use an ISO date such as `YYYY-MM-DD` in `lastReviewed` only when an editorial review has been documented. Timeline entries, Peoples profiles and chapters, and catalog records can carry individual review dates. For detailed references, Timeline entries and Peoples profiles or chapters can add a `citations` array. Use `title` and any documented fields among `url`, `author`, `year`, `journal`, `publisher`, `edition`, `volume`, `issue`, `pages`, `locator`, `doi`, `isbn`, and `supports` (the claim supported). Omit unknown fields. Existing source links remain supported.

Map boundaries and shaded relief are from [Natural Earth](https://www.naturalearthdata.com/).
Host at https://rioocode.github.io/africa-the-human-story/


## Founder and intellectual property

Founded and created by Rita Dukuray.

Africa: The Human Story™. All rights reserved in original project materials by their respective copyright owners. No general license for reproduction, redistribution or commercial reuse is granted, except where expressly authorized or permitted by law or applicable platform terms. Third-party materials retain their applicable rights and licenses.

See [RIGHTS.md](RIGHTS.md) for the project rights and contribution policy.

## Benin Iya geographic data

The viewer currently uses provisional image-space traces from the published regional comparison. The [Edo|cation survey article](https://link.springer.com/article/10.1007/s10437-025-09630-y) describes a project GeoPackage, and the [public StoryMap](https://storymaps.arcgis.com/stories/073a63abff98451eb46af491dd271400) provides context for the layers. Obtain the original vector layers and written reuse terms from MOWAA and the German Archaeological Institute before distributing an atlas export.

1. In QGIS, inspect the supplied CRS, metadata and survey coverage. Preserve Darling-derived lines, satellite observations, and field-verified courses as distinct source layers. Keep gaps and distinguish surveyed Inner and Outer City courses. Add a modern Ikpoba River reference only from an attributable, reusable source. Record observation dates separately from inferred construction dates.
2. If authorized source maps are all that is available, georeference each map independently with stable, surveyed control points distributed across its extent. Record the transformation, control points and residual errors. Check against independent points and flag areas with weak control. Digitize only legible features, retain separate provenance fields and assign confidence appropriate to the error. Avoid deriving coordinates directly from the atlas SVG.
3. Export a GeoJSON FeatureCollection in WGS84 longitude/latitude order. The viewer can also read explicitly configured EPSG:32631 or EPSG:32632 metre coordinates, as supplied by the project. Use LineString or MultiLineString and set each feature?s properties.layer to survey, satellite, inner, outer or river. Record properties.source, properties.confidence and properties.chronology. Use null for unknown chronology. A sourced Point with layer city can anchor the Benin City close-up. Preserve a separate source and license record alongside the export.
4. Compare the export with the original map and validate alignment, distances, layer membership and omissions against the published sources before adding regionalGeoJson to artifactMedia.model for benin-city-earthworks. Set its url to the licensed export and crs to its verified CRS. Keep the provisional fallback and mark the coverage of the connected dataset.

### Missing inputs for geographic detail

The currently available regional background is schematic. The Benin City view separately displays the NASA Earth Observatory Landsat 9 image from 11 January 2025. That published image is visual context and is kept separate from provisional survey traces.

To replace these references with registered geographic layers, obtain the following from their custodians or an authorized repository:

- The Edo|cation GeoPackage layers and reuse terms for Darling-derived lines, modern satellite observations, field-surveyed Inner and Outer Iya courses, entrances, and surviving sections. Retain field identifiers, preservation notes and chronology when present.
- A dated regional orthophoto or imagery export and a separately registered higher-resolution Benin City export, with permission to distribute both. Obtain the underlying survey DEM or a licensed elevation product, including datum, resolution and NoData information. Obtain a separately licensed modern waterways layer if needed.
- Approved textured scans or survey profiles for individually documented sections. Record the field identifier and relationship to the regional vector before replacing the representative section with an actual site model.

For a basemap export in QGIS, reproject the imagery, continuous bare-earth DEM and authorized vectors to the same CRS; clip to the published coverage and export a north-up tile grid. Use adjacent tiles with matching bounds and a common elevation datum. Export compressed RGB imagery and a matching single-channel grayscale PNG for heights, with no NoData pixels within emitted tiles. Export calibrated elevation offset and range in metres for each PNG. Do not derive heights from hillshade or image brightness. Inspect tile edges, compare the city tier with orthophotography and surveyed control points, and retain licenses and capture dates.

The optional artifactMedia.model.regionalTerrain object contains datumMetres and regional / city arrays of tiles. Each tile contains bounds in minX, minY, maxX, maxY order, crs matching regionalGeoJson, image URL, source, date, and optional elevation with url, offsetMetres and rangeMetres. The renderer requests the city tiles only on entry to that tier, uses a denser terrain mesh on desktop, and samples the decoded elevations to place the linework. Serve exports with compatible cross-origin access if hosted away from the atlas.

### Contemporary terrain prototype

The oblique and city views can request EOX Sentinel-2 cloudless imagery (2016?2017, CC BY 4.0) and Mapzen / Tilezen Terrarium elevation at the atlas?s Benin City reference coordinate. The regional source-map view retains the separate provisional earthwork traces. The prototype selects imagery by Web Mercator tile bounds and uses the Terrarium elevation encoding in metres with a local scale correction. It requests a 3 by 3 overview tile window, frames it to the canvas, and then refines the city-facing tile as the camera approaches. The provisional map appears alongside the modern view, with regional and city framing synchronized by view level. Its pixels are not used as geographic coordinates. It reduces refinement on touch and small screens and retains the survey diagram if the imagery service is unavailable.

See the [EOX attribution and license](https://eox.at/2017/08/sentinel-2-global-cloudless-mosaic) and [Terrain Tiles source credits](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). These sources describe contemporary terrain and land cover. The viewer keeps the representative historical Inner Iya cross-section separate.
