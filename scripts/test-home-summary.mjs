const endpoint =
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ||
  "https://dev-position2-headless.pantheonsite.io/graphql";

const query = `
  query {
    page(id: "/", idType: URI) {
      homePageFields {
        bannerHeading
        bannerDescription
        desktopBannerImage { node { sourceUrl } }
        primaryCtaButton { url title }
        secondaryCtaButton { url title }
        problemHeading
        changesHeading
        changeCard1 { title description }
        changeCard2 { title description }
        changeCard3 { title description }
        systemHeading
        systemLayer1 { numberLabel title }
        systemLayer2 { numberLabel title }
        systemLayer3 { numberLabel title }
        compoundingHeading
        industriesHeading
        industryCard1 { title link { url title } }
        industryCard2 { title link { url title } }
        industryCard3 { title link { url title } }
        insightsHeading
        insightCard1 { title typeLabel }
        insightCard2 { title typeLabel }
        insightCard3 { title typeLabel }
        bottomCtaHeading
        bottomCtaButton { url title }
      }
    }
  }
`;

const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 45000);

try {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
    signal: controller.signal,
  });
  const json = await res.json();
  if (json.errors) {
    console.log("ERRORS", JSON.stringify(json.errors, null, 2));
    process.exitCode = 1;
  }
  const f = json.data?.page?.homePageFields;
  if (!f) {
    console.log("NO_FIELDS", JSON.stringify(json, null, 2));
    process.exitCode = 1;
    process.exit();
  }

  const summary = {
    bannerHeading: f.bannerHeading,
    hasBannerImage: Boolean(f.desktopBannerImage?.node?.sourceUrl),
    primaryCta: f.primaryCtaButton,
    secondaryCta: f.secondaryCtaButton,
    changeCards: [f.changeCard1?.title, f.changeCard2?.title, f.changeCard3?.title],
    systemLayers: [
      `${f.systemLayer1?.numberLabel || "-"} ${f.systemLayer1?.title || ""}`.trim(),
      `${f.systemLayer2?.numberLabel || "-"} ${f.systemLayer2?.title || ""}`.trim(),
      `${f.systemLayer3?.numberLabel || "-"} ${f.systemLayer3?.title || ""}`.trim(),
    ],
    industryLinks: [
      f.industryCard1?.link,
      f.industryCard2?.link,
      f.industryCard3?.link,
    ],
    insightTitles: [f.insightCard1?.title, f.insightCard2?.title, f.insightCard3?.title],
    bottomCta: f.bottomCtaButton,
  };
  console.log(JSON.stringify(summary, null, 2));
} catch (e) {
  console.error(String(e));
  process.exitCode = 1;
} finally {
  clearTimeout(timer);
}
