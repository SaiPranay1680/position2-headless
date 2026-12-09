const endpoint =
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ||
  "https://dev-position2-headless.pantheonsite.io/graphql";

const query = `
  query HomePage {
    page(id: "/", idType: URI) {
      title
      homePageFields {
        bannerHeading
        bannerDescription
        desktopBannerImage { node { sourceUrl altText } }
        mobileBannerImage { node { sourceUrl altText } }
        primaryCtaButton { url title target }
        secondaryCtaButton { url title target }
        problemHeading
        problemDescription
        changesHeading
        changesDescription
        changeCard1 { title description icon { node { sourceUrl } } }
        changeCard2 { title description icon { node { sourceUrl } } }
        changeCard3 { title description icon { node { sourceUrl } } }
        systemHeading
        systemSubheading
        systemLayer1 { numberLabel title description footnote image { node { sourceUrl } } }
        systemLayer2 { numberLabel title description footnote image { node { sourceUrl } } }
        systemLayer3 { numberLabel title description footnote image { node { sourceUrl } } }
        compoundingHeading
        compoundingDescription
        compoundingCta { url title }
        compoundingImage { node { sourceUrl } }
        industriesHeading
        industriesDescription
        industryCard1 { label title description impactLabel impactText image { node { sourceUrl } } link { url title } }
        industryCard2 { label title description impactLabel impactText image { node { sourceUrl } } link { url title } }
        industryCard3 { label title description impactLabel impactText image { node { sourceUrl } } link { url title } }
        insightsHeading
        insightCard1 { typeLabel title metaText image { node { sourceUrl } } link { url title } }
        insightCard2 { typeLabel title metaText image { node { sourceUrl } } link { url title } }
        insightCard3 { typeLabel title metaText image { node { sourceUrl } } link { url title } }
        bottomCtaHeading
        bottomCtaDescription
        bottomCtaButton { url title }
      }
    }
  }
`;

const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 30000);

try {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
    signal: controller.signal,
  });
  const json = await res.json();
  if (json.errors) {
    console.log("ERRORS:");
    console.log(JSON.stringify(json.errors, null, 2));
  }
  console.log("DATA:");
  console.log(JSON.stringify(json.data, null, 2));
} catch (error) {
  console.error(String(error));
  process.exitCode = 1;
} finally {
  clearTimeout(timer);
}
