import { fetchGraphQL } from "@/lib/cms";

export type AcfMediaNode = {
  sourceUrl: string | null;
  altText: string | null;
  mediaItemUrl: string | null;
} | null;

export type AcfImage = {
  node: AcfMediaNode;
} | null;

export type AcfLink = {
  url: string | null;
  title: string | null;
  target: string | null;
} | null;

export type ChangeCard = {
  title: string | null;
  description: string | null;
  icon: AcfImage;
} | null;

export type SystemLayer = {
  numberLabel: string | null;
  title: string | null;
  description: string | null;
  footnote: string | null;
  image: AcfImage;
} | null;

export type IndustryCard = {
  label: string | null;
  title: string | null;
  description: string | null;
  impactLabel: string | null;
  impactText: string | null;
  image: AcfImage;
  link: AcfLink;
} | null;

export type InsightCard = {
  typeLabel: string | null;
  title: string | null;
  metaText: string | null;
  image: AcfImage;
  link: AcfLink;
} | null;

export type HomePageFields = {
  bannerHeading: string | null;
  bannerDescription: string | null;
  desktopBannerImage: AcfImage;
  mobileBannerImage: AcfImage;
  primaryCtaButton: AcfLink;
  secondaryCtaButton: AcfLink;
  problemHeading: string | null;
  problemDescription: string | null;
  changesHeading: string | null;
  changesDescription: string | null;
  changeCard1: ChangeCard;
  changeCard2: ChangeCard;
  changeCard3: ChangeCard;
  systemHeading: string | null;
  systemSubheading: string | null;
  systemLayer1: SystemLayer;
  systemLayer2: SystemLayer;
  systemLayer3: SystemLayer;
  compoundingHeading: string | null;
  compoundingDescription: string | null;
  compoundingCta: AcfLink;
  compoundingImage: AcfImage;
  industriesHeading: string | null;
  industriesDescription: string | null;
  industryCard1: IndustryCard;
  industryCard2: IndustryCard;
  industryCard3: IndustryCard;
  insightsHeading: string | null;
  insightCard1: InsightCard;
  insightCard2: InsightCard;
  insightCard3: InsightCard;
  bottomCtaHeading: string | null;
  bottomCtaDescription: string | null;
  bottomCtaButton: AcfLink;
} | null;

export type HomePageData = {
  page: {
    title: string;
    uri: string;
    homePageFields: HomePageFields;
  } | null;
};

const HOME_QUERY = `
  query HomePage {
    page(id: "/", idType: URI) {
      title
      uri
      homePageFields {
        bannerHeading
        bannerDescription
        desktopBannerImage {
          node {
            sourceUrl
            altText
            mediaItemUrl
          }
        }
        mobileBannerImage {
          node {
            sourceUrl
            altText
            mediaItemUrl
          }
        }
        primaryCtaButton {
          url
          title
          target
        }
        secondaryCtaButton {
          url
          title
          target
        }
        problemHeading
        problemDescription
        changesHeading
        changesDescription
        changeCard1 {
          title
          description
          icon {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
        }
        changeCard2 {
          title
          description
          icon {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
        }
        changeCard3 {
          title
          description
          icon {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
        }
        systemHeading
        systemSubheading
        systemLayer1 {
          numberLabel
          title
          description
          footnote
          image {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
        }
        systemLayer2 {
          numberLabel
          title
          description
          footnote
          image {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
        }
        systemLayer3 {
          numberLabel
          title
          description
          footnote
          image {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
        }
        compoundingHeading
        compoundingDescription
        compoundingCta {
          url
          title
          target
        }
        compoundingImage {
          node {
            sourceUrl
            altText
            mediaItemUrl
          }
        }
        industriesHeading
        industriesDescription
        industryCard1 {
          label
          title
          description
          impactLabel
          impactText
          image {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
          link {
            url
            title
            target
          }
        }
        industryCard2 {
          label
          title
          description
          impactLabel
          impactText
          image {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
          link {
            url
            title
            target
          }
        }
        industryCard3 {
          label
          title
          description
          impactLabel
          impactText
          image {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
          link {
            url
            title
            target
          }
        }
        insightsHeading
        insightCard1 {
          typeLabel
          title
          metaText
          image {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
          link {
            url
            title
            target
          }
        }
        insightCard2 {
          typeLabel
          title
          metaText
          image {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
          link {
            url
            title
            target
          }
        }
        insightCard3 {
          typeLabel
          title
          metaText
          image {
            node {
              sourceUrl
              altText
              mediaItemUrl
            }
          }
          link {
            url
            title
            target
          }
        }
        bottomCtaHeading
        bottomCtaDescription
        bottomCtaButton {
          url
          title
          target
        }
      }
    }
  }
`;

export function getImageUrl(image: AcfImage) {
  return image?.node?.sourceUrl ?? image?.node?.mediaItemUrl ?? null;
}

export function getImageAlt(image: AcfImage, fallback = "") {
  return image?.node?.altText || fallback;
}

function hasContent(
  value: { title?: string | null } | null | undefined,
): boolean {
  return Boolean(value?.title?.trim());
}

export function getChangeCards(fields: HomePageFields | undefined) {
  return [fields?.changeCard1, fields?.changeCard2, fields?.changeCard3].filter(
    hasContent,
  ) as NonNullable<ChangeCard>[];
}

export function getSystemLayers(fields: HomePageFields | undefined) {
  return [
    fields?.systemLayer1,
    fields?.systemLayer2,
    fields?.systemLayer3,
  ].filter(hasContent) as NonNullable<SystemLayer>[];
}

export function getIndustryCards(fields: HomePageFields | undefined) {
  return [
    fields?.industryCard1,
    fields?.industryCard2,
    fields?.industryCard3,
  ].filter(hasContent) as NonNullable<IndustryCard>[];
}

export function getInsightCards(fields: HomePageFields | undefined) {
  return [
    fields?.insightCard1,
    fields?.insightCard2,
    fields?.insightCard3,
  ].filter(hasContent) as NonNullable<InsightCard>[];
}

export async function getHomePage() {
  return fetchGraphQL<HomePageData>(HOME_QUERY);
}
