const endpoint =
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ||
  "https://dev-position2-headless.pantheonsite.io/graphql";

const uri = process.argv[2] || "/";

const query = `
  query AiTechPage($uri: ID!) {
    page(id: $uri, idType: URI) {
      title
      uri
      aiTechPageSections {
        aiTechHeroHeading
        aiTechHeroDescription
        aiTechHeroCtaLabel
        aiTechHeroCtaUrl
        aiTechHeroImage { node { sourceUrl altText } }
        aiTechFormulaHeading
        aiTechFormulaIntro
        aiTechFormulaItem1Title
        aiTechFormulaItem1Description
        aiTechFormulaItem1Icon { node { sourceUrl altText } }
        aiTechFormulaItem2Title
        aiTechFormulaItem2Description
        aiTechFormulaItem2Icon { node { sourceUrl altText } }
        aiTechFormulaItem3Title
        aiTechFormulaItem3Description
        aiTechFormulaItem3Icon { node { sourceUrl altText } }
        aiTechFormulaItem4Title
        aiTechFormulaItem4Description
        aiTechFormulaItem4Icon { node { sourceUrl altText } }
        aiTechFormulaItem5Title
        aiTechFormulaItem5Description
        aiTechFormulaItem5Icon { node { sourceUrl altText } }
        aiTechFormulaItem6Title
        aiTechFormulaItem6Description
        aiTechFormulaItem6Icon { node { sourceUrl altText } }
        aiTechLeadersHeading
        aiTechLeader1Logo { node { sourceUrl altText } }
        aiTechLeader1Name
        aiTechLeader2Logo { node { sourceUrl altText } }
        aiTechLeader2Name
        aiTechLeader3Logo { node { sourceUrl altText } }
        aiTechLeader3Name
        aiTechServicesHeading
        aiTechServicesIntro
        aiTechService1Title
        aiTechService1Description
        aiTechService1Url
        aiTechService2Title
        aiTechService2Description
        aiTechService2Url
        aiTechService3Title
        aiTechService3Description
        aiTechService3Url
        aiTechService4Title
        aiTechService4Description
        aiTechService4Url
        aiTechService5Title
        aiTechService5Description
        aiTechService5Url
        aiTechPartnerHeading
        aiTechPartnerDescription
        aiTechPartnerImage { node { sourceUrl altText } }
        aiTechPartnerCtaLabel
        aiTechPartnerCtaUrl
        aiTechFinalCtaHeading
        aiTechFinalCtaDescription
        aiTechFinalCtaButtonLabel
        aiTechFinalCtaButtonUrl
      }
    }
  }
`;

const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 30000);

try {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { uri } }),
    signal: controller.signal,
  });

  const json = await response.json();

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
