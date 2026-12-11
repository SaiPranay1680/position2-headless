import { fetchGraphQL } from "@/lib/cms";
import type { AcfImage, AcfLink } from "@/lib/home";
import { getImageAlt, getImageUrl } from "@/lib/home";

export type FeatureCard = {
  title: string | null;
  description: string | null;
  icon: AcfImage;
} | null;

export type ProcessStep = {
  numberLabel: string | null;
  title: string | null;
  description: string | null;
  image: AcfImage;
} | null;

export type UxDueDiligenceFields = {
  bannerHeading: string | null;
  bannerDescription: string | null;
  desktopBannerImage: AcfImage;
  mobileBannerImage: AcfImage;
  primaryCtaButton: AcfLink;
  secondaryCtaButton: AcfLink;
  whyHeading: string | null;
  whyDescription: string | null;
  whyImage: AcfImage;
  getHeading: string | null;
  getCard1: FeatureCard;
  getCard2: FeatureCard;
  getCard3: FeatureCard;
  getCard4: FeatureCard;
  valueHeading: string | null;
  valueDescription: string | null;
  valueCard1: FeatureCard;
  valueCard2: FeatureCard;
  valueCard3: FeatureCard;
  processHeading: string | null;
  processStep1: ProcessStep;
  processStep2: ProcessStep;
  processStep3: ProcessStep;
  processStep4: ProcessStep;
  bottomCtaHeading: string | null;
  bottomCtaDescription: string | null;
  bottomCtaButton: AcfLink;
} | null;

export type UxDueDiligencePageData = {
  page: {
    title: string;
    uri: string;
    uxDueDiligenceFields: UxDueDiligenceFields;
  } | null;
};

/** Template defaults from staging.position2.com/ux-due-diligence */
export const UXDD_TEMPLATE = {
  bannerHeading:
    "Reduce Acquisition Risk with UX/UI Intelligence That Converts",
  bannerDescription:
    "Empower investment strategies and accelerate value creation with proven UX/UI audits built for Private Equity and Venture Capital firms.",
  primaryCta: {
    url: "/contact-us",
    title: "Talk to an expert",
    target: null,
  } satisfies NonNullable<AcfLink>,
  whyHeading: "Why UX/UI Matters for You",
  whyDescription:
    "Elevate your due diligence—and post-acquisition strategy—with deep insights into user experience that drive onboarding, retention, and monetization. Our UX/UI audit ensures you're not just buying assets—but unlocking true customer value.",
  getHeading: "What You'll Get",
  getCards: [
    {
      title: "UX Health Score",
      description:
        "An at-a-glance rating of usability, clarity, accessibility, and brand cohesion.",
    },
    {
      title: "Predictive Behavior Analysis",
      description:
        "Forecast the conversion lift from UX/UI optimizations.",
    },
    {
      title: "Cross-Channel Insights",
      description:
        "Desktop and mobile performance compared to benchmarks.",
    },
    {
      title: "AI-based Automated Reporting",
      description:
        "Smart dashboards track engagement, task success, drop-offs, and load-time friction—while surfacing actionable insights for faster optimization.",
    },
  ],
  valueHeading: "How This Drives Value",
  valueDescription:
    'Adapting "Data → Insights → Action" for investment outcomes:',
  valueCards: [
    {
      title: "Detect Low-Hanging Fruit",
      description:
        "Pinpoint quick-win UX/UI enhancements to boost onboarding, reduce churn, or elevate NPS.",
    },
    {
      title: "Prioritize Investment Areas",
      description:
        "Identify where UX/UI has the highest ROI potential to inform product roadmaps and capital deployment.",
    },
    {
      title: "Standardize UX Across Portfolio",
      description:
        "Create consistent audit frameworks for all acquisitions—efficiency, clarity, repeatability.",
    },
  ],
  processHeading: "Our 4-Phase Audit Process",
  processSteps: [
    {
      numberLabel: "01",
      title: "Discovery & Benchmarking",
      description:
        "Evaluate the current UX/UI posture against industry and internal standards.",
    },
    {
      numberLabel: "02",
      title: "Audit & UX Analysis",
      description:
        "Heuristic evaluation, usability reviews, and accessibility testing.",
    },
    {
      numberLabel: "03",
      title: "Reporting & Insights",
      description:
        "Actionable dashboards and stakeholder presentations aligned to financial KPIs.",
    },
    {
      numberLabel: "04",
      title: "Roadmap & Execution Planning",
      description:
        "UX/UI enhancements prioritized by conversion lift and monetization impact.",
    },
  ],
  bottomCtaHeading:
    "Ready to Optimize Your Investment Outcomes? Talk to a UX/UI Investment Strategist Today",
  bottomCtaDescription: "",
  bottomCta: {
    url: "/contact-us",
    title: "Talk to an expert",
    target: null,
  } satisfies NonNullable<AcfLink>,
};

const UX_DUE_DILIGENCE_QUERY = `
  query UxDueDiligencePage {
    page(id: "/ux-due-diligence/", idType: URI) {
      title
      uri
      uxDueDiligenceFields {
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
        whyHeading
        whyDescription
        whyImage {
          node {
            sourceUrl
            altText
            mediaItemUrl
          }
        }
        getHeading
        getCard1 {
          title
          description
          icon {
            node {
              sourceUrl
              altText
            }
          }
        }
        getCard2 {
          title
          description
          icon {
            node {
              sourceUrl
              altText
            }
          }
        }
        getCard3 {
          title
          description
          icon {
            node {
              sourceUrl
              altText
            }
          }
        }
        getCard4 {
          title
          description
          icon {
            node {
              sourceUrl
              altText
            }
          }
        }
        valueHeading
        valueDescription
        valueCard1 {
          title
          description
          icon {
            node {
              sourceUrl
              altText
            }
          }
        }
        valueCard2 {
          title
          description
          icon {
            node {
              sourceUrl
              altText
            }
          }
        }
        valueCard3 {
          title
          description
          icon {
            node {
              sourceUrl
              altText
            }
          }
        }
        processHeading
        processStep1 {
          numberLabel
          title
          description
          image {
            node {
              sourceUrl
              altText
            }
          }
        }
        processStep2 {
          numberLabel
          title
          description
          image {
            node {
              sourceUrl
              altText
            }
          }
        }
        processStep3 {
          numberLabel
          title
          description
          image {
            node {
              sourceUrl
              altText
            }
          }
        }
        processStep4 {
          numberLabel
          title
          description
          image {
            node {
              sourceUrl
              altText
            }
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

function hasTitle(
  value: { title?: string | null } | null | undefined,
): boolean {
  return Boolean(value?.title?.trim());
}

export function getGetCards(fields: UxDueDiligenceFields | undefined) {
  const fromCms = [
    fields?.getCard1,
    fields?.getCard2,
    fields?.getCard3,
    fields?.getCard4,
  ].filter(hasTitle) as NonNullable<FeatureCard>[];

  if (fromCms.length > 0) return fromCms;

  return UXDD_TEMPLATE.getCards.map((card) => ({
    title: card.title,
    description: card.description,
    icon: null,
  }));
}

export function getValueCards(fields: UxDueDiligenceFields | undefined) {
  const fromCms = [
    fields?.valueCard1,
    fields?.valueCard2,
    fields?.valueCard3,
  ].filter(hasTitle) as NonNullable<FeatureCard>[];

  if (fromCms.length > 0) return fromCms;

  return UXDD_TEMPLATE.valueCards.map((card) => ({
    title: card.title,
    description: card.description,
    icon: null,
  }));
}

export function getProcessSteps(fields: UxDueDiligenceFields | undefined) {
  const fromCms = [
    fields?.processStep1,
    fields?.processStep2,
    fields?.processStep3,
    fields?.processStep4,
  ].filter(hasTitle) as NonNullable<ProcessStep>[];

  if (fromCms.length > 0) return fromCms;

  return UXDD_TEMPLATE.processSteps.map((step) => ({
    numberLabel: step.numberLabel,
    title: step.title,
    description: step.description,
    image: null,
  }));
}

export function pickText(
  cmsValue: string | null | undefined,
  fallback: string,
) {
  return cmsValue?.trim() ? cmsValue : fallback;
}

export function pickLink(
  cmsValue: AcfLink | undefined,
  fallback: NonNullable<AcfLink>,
): NonNullable<AcfLink> {
  if (cmsValue?.url?.trim()) {
    return {
      url: cmsValue.url,
      title: cmsValue.title || fallback.title,
      target: cmsValue.target,
    };
  }
  return fallback;
}

export { getImageAlt, getImageUrl };

export async function getUxDueDiligencePage() {
  try {
    return await fetchGraphQL<UxDueDiligencePageData>(UX_DUE_DILIGENCE_QUERY);
  } catch (error) {
    // Template still renders if CMS page/fields are not ready yet.
    console.error("UX Due Diligence CMS fetch failed:", error);
    return {
      page: {
        title: "UX Due Diligence",
        uri: "/ux-due-diligence/",
        uxDueDiligenceFields: null,
      },
    } satisfies UxDueDiligencePageData;
  }
}
