# ENAIS Community Atlas

The interactive map of AI safety groups, co-working spaces and contact people across Europe, shown on [enais.co](https://www.enais.co).

## How it works

```
Group submits form ──► Airtable (Status: Pending)
                          │  reviewer sets Status = Approved
                          ▼
              Google Sheet "ENAIS map – public feed" (tab: feed)
                          │  read live by the browser on every page load
                          ▼
              enais.co page ──► this script draws the map
```

* **Data** lives only in the public feed sheet (name, type, city, country, public link, coordinates, status).
  No emails, notes or private links are ever in this repository or the feed.
* **Code** lives here. Webflow holds only a two-line loader that points at a fixed release.
* Only rows with `status = listed` are shown. Set a row to `inactive` to hide it.

## Webflow loader

Put this in a Code Embed element where the map should appear:

```html
<div id="enais-atlas"></div>
<script src="https://cdn.jsdelivr.net/gh/enais-hub/enais-map@v1.0.0/dist/enais-map.js" defer></script>
```

## Updating the map design

1. Edit `src/atlas.template.html` (open it in a browser to preview with the built-in snapshot).
2. Run `node scripts/build.js` to regenerate `dist/enais-map.js`.
3. Open a pull request. After review, merge and create a release tag, e.g. `v1.1.0`.
4. In Webflow, change `@v1.0.0` to the new tag and publish. Rollback = change the tag back.

## Feed columns

| column | example | notes |
|---|---|---|
| name | AI Safety Berlin | public display name |
| type | City group | City group · University group · National group · Co-working space · Contact person |
| city / country | Berlin / Germany | country must match the map's country names |
| website | https://… | public link only, never a private invite link |
| lat / lng | 52.52 / 13.405 | decimal degrees |
| status | listed | `listed` shows, anything else hides |

## Monthly health check

`.github/workflows/monthly-check.yml` runs on the 1st of each month. It tests every link in the feed and
opens an issue listing broken or redirected links for the monthly review.

## Rollback

`docs/rollback-umap-embed.html` holds the previous uMap embed code for the /map page.
