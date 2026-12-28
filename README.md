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
