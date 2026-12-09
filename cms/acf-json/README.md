# Home Page ACF Fields

Field group JSON for the Position²-style homepage: [position2.com](https://www.position2.com/).

## Files

| File | Use |
|---|---|
| `home-page-fields.import.json` | Import in WP Admin → **ACF → Tools → Import Field Groups** |
| `group_home_page_fields.json` | Full local-JSON style file (same fields, more complete metadata) |

GraphQL type name: `homePageFields`

## Import steps

1. In WordPress, open **ACF → Tools**
2. Under **Import Field Groups**, choose `home-page-fields.import.json`
3. Import
4. Open the group **Home Page Fields**
5. Confirm **GraphQL → Show in GraphQL = Yes** and type name `homePageFields`
6. Confirm location is **Front Page** (or Page = Home)
7. If you already created a banner-only group with the same name, delete/merge the old one first to avoid duplicates
8. Open **Pages → Home**, fill content, **Update**

## Sections covered

1. Banner
2. Problem
3. What Changes (repeater cards)
4. System Layers (repeater)
5. Compounding Advantage
6. Industry Expertise (repeater)
7. Insights & Trends (repeater)
8. Bottom CTA

## After you fill content

Tell the frontend the fields are ready. Then we update `lib/home.ts` + `app/page.tsx` to render every section.
