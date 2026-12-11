# UX Due Diligence ACF fields

Source page: [staging.position2.com/ux-due-diligence](https://staging.position2.com/ux-due-diligence)

## Files

| File | Use |
|---|---|
| `ux-due-diligence-fields-free.import.json` | Import in **ACF → Tools → Import Field Groups** |
| `ux-due-diligence.query.graphql` | Test query in GraphiQL |

GraphQL type / field: `uxDueDiligenceFields`

## Import steps

1. Create WordPress page with slug `ux-due-diligence` (if it does not exist)
2. ACF → Tools → Import → upload `ux-due-diligence-fields-free.import.json`
3. Open field group **UX Due Diligence Page Fields**
4. Confirm **Show in GraphQL = Yes**
5. Location rule: Page = `ux-due-diligence`  
   If import location fails, set it manually to that page
6. Fill content on the page → Update
7. Run `ux-due-diligence.query.graphql` in GraphiQL

## Sections mapped from the live page

1. Banner
2. Why UX/UI Matters
3. What You'll Get (4 cards)
4. How This Drives Value (3 cards)
5. 4-Phase Audit Process (4 steps)
6. Bottom CTA

Uses **Group** fields (ACF Free). No Repeaters.
