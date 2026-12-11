import { fetchGraphQL } from "@/lib/cms";

export type AcfMedia = {
  node: {
    sourceUrl: string | null;
    altText: string | null;
    mediaItemUrl: string | null;
  } | null;
};

export type AiTechFormulaItem = {
  title: string | null;
  description: string | null;
  icon: AcfMedia | null;
};

export type AiTechLeader = {
  logo: AcfMedia;
  name: string | null;
};

export type AiTechService = {
  title: string | null;
  description: string | null;
  url: string | null;
};

export type AiTechPageFields = {
  aiTechHeroHeading: string | null;
  aiTechHeroDescription: string | null;
  aiTechHeroCtaLabel: string | null;
  aiTechHeroCtaUrl: string | null;
  aiTechHeroImage: AcfMedia;
  aiTechFormulaHeading: string | null;
  aiTechFormulaIntro: string | null;
  aiTechFormulaItem1Title: string | null;
  aiTechFormulaItem1Description: string | null;
  aiTechFormulaItem1Icon: AcfMedia;
  aiTechFormulaItem2Title: string | null;
  aiTechFormulaItem2Description: string | null;
  aiTechFormulaItem2Icon: AcfMedia;
  aiTechFormulaItem3Title: string | null;
  aiTechFormulaItem3Description: string | null;
  aiTechFormulaItem3Icon: AcfMedia;
  aiTechFormulaItem4Title: string | null;
  aiTechFormulaItem4Description: string | null;
  aiTechFormulaItem4Icon: AcfMedia;
  aiTechFormulaItem5Title: string | null;
  aiTechFormulaItem5Description: string | null;
  aiTechFormulaItem5Icon: AcfMedia;
  aiTechFormulaItem6Title: string | null;
  aiTechFormulaItem6Description: string | null;
  aiTechFormulaItem6Icon: AcfMedia;
  aiTechLeadersHeading: string | null;
  aiTechLeader1Logo: AcfMedia;
  aiTechLeader1Name: string | null;
  aiTechLeader2Logo: AcfMedia;
  aiTechLeader2Name: string | null;
  aiTechLeader3Logo: AcfMedia;
  aiTechLeader3Name: string | null;
  aiTechServicesHeading: string | null;
  aiTechServicesIntro: string | null;
  aiTechService1Title: string | null;
  aiTechService1Description: string | null;
  aiTechService1Url: string | null;
  aiTechService2Title: string | null;
  aiTechService2Description: string | null;
  aiTechService2Url: string | null;
  aiTechService3Title: string | null;
  aiTechService3Description: string | null;
  aiTechService3Url: string | null;
  aiTechService4Title: string | null;
  aiTechService4Description: string | null;
  aiTechService4Url: string | null;
  aiTechService5Title: string | null;
  aiTechService5Description: string | null;
  aiTechService5Url: string | null;
  aiTechPartnerHeading: string | null;
  aiTechPartnerDescription: string | null;
  aiTechPartnerImage: AcfMedia;
  aiTechPartnerCtaLabel: string | null;
  aiTechPartnerCtaUrl: string | null;
  aiTechFinalCtaHeading: string | null;
  aiTechFinalCtaDescription: string | null;
  aiTechFinalCtaButtonLabel: string | null;
  aiTechFinalCtaButtonUrl: string | null;
} | null;

export type AiTechPageData = {
  page: {
    title: string;
    uri: string;
    aiTechPageSections: AiTechPageFields;
  } | null;
};

const AI_TECH_QUERY = `
  query AiTechPage($uri: ID!) {
    page(id: $uri, idType: URI) {
      title
      uri
      aiTechPageSections {
        aiTechHeroHeading
        aiTechHeroDescription
        aiTechHeroCtaLabel
        aiTechHeroCtaUrl
        aiTechHeroImage { node { sourceUrl altText mediaItemUrl } }
        aiTechFormulaHeading
        aiTechFormulaIntro
        aiTechFormulaItem1Title
        aiTechFormulaItem1Description
        aiTechFormulaItem1Icon { node { sourceUrl altText mediaItemUrl } }
        aiTechFormulaItem2Title
        aiTechFormulaItem2Description
        aiTechFormulaItem2Icon { node { sourceUrl altText mediaItemUrl } }
        aiTechFormulaItem3Title
        aiTechFormulaItem3Description
        aiTechFormulaItem3Icon { node { sourceUrl altText mediaItemUrl } }
        aiTechFormulaItem4Title
        aiTechFormulaItem4Description
        aiTechFormulaItem4Icon { node { sourceUrl altText mediaItemUrl } }
        aiTechFormulaItem5Title
        aiTechFormulaItem5Description
        aiTechFormulaItem5Icon { node { sourceUrl altText mediaItemUrl } }
        aiTechFormulaItem6Title
        aiTechFormulaItem6Description
        aiTechFormulaItem6Icon { node { sourceUrl altText mediaItemUrl } }
        aiTechLeadersHeading
        aiTechLeader1Logo { node { sourceUrl altText mediaItemUrl } }
        aiTechLeader1Name
        aiTechLeader2Logo { node { sourceUrl altText mediaItemUrl } }
        aiTechLeader2Name
        aiTechLeader3Logo { node { sourceUrl altText mediaItemUrl } }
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
        aiTechPartnerImage { node { sourceUrl altText mediaItemUrl } }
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

export async function getAiTechPage(uri: string) {
  return fetchGraphQL<AiTechPageData>(AI_TECH_QUERY, { uri });
}

export function getImageUrl(image: AcfMedia | null) {
  return image?.node?.sourceUrl ?? image?.node?.mediaItemUrl ?? null;
}

export function getImageAlt(image: AcfMedia | null, fallback = "") {
  return image?.node?.altText || fallback;
}

export function getFormulaItems(fields: AiTechPageFields): AiTechFormulaItem[] {
  if (!fields) return [];

  return [
    { title: fields.aiTechFormulaItem1Title, description: fields.aiTechFormulaItem1Description, icon: fields.aiTechFormulaItem1Icon },
    { title: fields.aiTechFormulaItem2Title, description: fields.aiTechFormulaItem2Description, icon: fields.aiTechFormulaItem2Icon },
    { title: fields.aiTechFormulaItem3Title, description: fields.aiTechFormulaItem3Description, icon: fields.aiTechFormulaItem3Icon },
    { title: fields.aiTechFormulaItem4Title, description: fields.aiTechFormulaItem4Description, icon: fields.aiTechFormulaItem4Icon },
    { title: fields.aiTechFormulaItem5Title, description: fields.aiTechFormulaItem5Description, icon: fields.aiTechFormulaItem5Icon },
    { title: fields.aiTechFormulaItem6Title, description: fields.aiTechFormulaItem6Description, icon: fields.aiTechFormulaItem6Icon },
  ].filter((item) => Boolean(item.title?.trim()));
}

export function getLeaders(fields: AiTechPageFields): AiTechLeader[] {
  if (!fields) return [];

  return [
    { logo: fields.aiTechLeader1Logo, name: fields.aiTechLeader1Name },
    { logo: fields.aiTechLeader2Logo, name: fields.aiTechLeader2Name },
    { logo: fields.aiTechLeader3Logo, name: fields.aiTechLeader3Name },
  ].filter((item) => Boolean(item.name?.trim()) || getImageUrl(item.logo));
}

export function getServices(fields: AiTechPageFields): AiTechService[] {
  if (!fields) return [];

  return [
    { title: fields.aiTechService1Title, description: fields.aiTechService1Description, url: fields.aiTechService1Url },
    { title: fields.aiTechService2Title, description: fields.aiTechService2Description, url: fields.aiTechService2Url },
    { title: fields.aiTechService3Title, description: fields.aiTechService3Description, url: fields.aiTechService3Url },
    { title: fields.aiTechService4Title, description: fields.aiTechService4Description, url: fields.aiTechService4Url },
    { title: fields.aiTechService5Title, description: fields.aiTechService5Description, url: fields.aiTechService5Url },
  ].filter((item) => Boolean(item.title?.trim()));
}
