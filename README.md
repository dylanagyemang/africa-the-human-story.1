# Africa: The Human Story™

An interactive historical atlas of African peoples, civilizations, and archaeological sites. Modern borders are off by default and available for geographic orientation.

## Explore the atlas

Download or clone this repository, then open [index.html](index.html) in a web browser. The atlas runs as a standalone webpage with no installation or build step.

- **Timeline** spans six eras. Drag the slider to explore mapped records and use the **Milestones** tab to filter by topic.
- **Peoples** includes historical communities and prehistoric archaeological profiles. Use the directory to open a profile or select several peoples on the map.
- **Books & references** includes a bibliography, recommended Holocene reading, and sources drawn from Timeline and Peoples. Open a source’s **Atlas topics** to find linked records or profiles.

Coverage is uneven. West Africa has the most detailed political and trade histories, while parts of Central Africa, the western Indian Ocean and several histories of decolonization have fewer records. Dates and map locations are approximate where indicated. A source link records supporting material, while cross-verification requires checking the claim against two independent published academic books.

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
