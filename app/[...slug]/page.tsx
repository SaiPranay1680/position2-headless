import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsImage } from "@/components/CmsImage";
import { CmsText } from "@/components/CmsText";
import {
  getAiTechPage,
  getFormulaItems,
  getImageAlt,
  getImageUrl,
  getLeaders,
  getServices,
} from "@/lib/ai-tech";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

function getPageUri(slug: string[]) {
  return `/${slug.map((segment) => encodeURIComponent(segment)).join("/")}/`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getAiTechPage(getPageUri(slug));
  const page = data.page;

  if (!page) return {};

  return {
    title: page.title,
  };
}

export const instant = false;

export default async function AiTechPage({ params }: PageProps) {
  const { slug } = await params;
  const uri = getPageUri(slug);
  const data = await getAiTechPage(uri);
  const page = data.page;

  if (!page) notFound();

  const fields = page.aiTechPageSections;
  const heroImage = getImageUrl(fields?.aiTechHeroImage ?? null);
  const partnerImage = getImageUrl(fields?.aiTechPartnerImage ?? null);
  const formulaItems = getFormulaItems(fields);
  const leaders = getLeaders(fields);
  const services = getServices(fields);

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        {heroImage && (
          <CmsImage
            src={heroImage}
            alt={getImageAlt(fields?.aiTechHeroImage ?? null, fields?.aiTechHeroHeading || page.title)}
            fill
            priority
            className="object-cover opacity-45"
            sizes="100vw"
          />
        )}
        <div className="relative mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col justify-center px-6 py-20">
          <CmsText
            as="h1"
            value={fields?.aiTechHeroHeading ?? page.title}
            className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl"
          />
          <CmsText
            value={fields?.aiTechHeroDescription}
            className="mt-6 max-w-2xl text-lg leading-8 text-white/80"
          />
          {fields?.aiTechHeroCtaUrl && fields?.aiTechHeroCtaLabel && (
            <a
              href={fields.aiTechHeroCtaUrl}
              className="mt-8 inline-flex w-fit items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950"
            >
              {fields.aiTechHeroCtaLabel}
            </a>
          )}
        </div>
      </section>

      {(fields?.aiTechFormulaHeading || fields?.aiTechFormulaIntro || formulaItems.length > 0) && (
        <section className="border-t border-zinc-100">
          <div className="mx-auto w-full max-w-6xl px-6 py-20">
            <CmsText
              as="h2"
              value={fields?.aiTechFormulaHeading}
              className="max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl"
            />
            <CmsText
              value={fields?.aiTechFormulaIntro}
              className="mt-5 max-w-3xl text-lg leading-8 text-zinc-600"
            />
            {formulaItems.length > 0 && (
              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {formulaItems.map((item, index) => {
                  const icon = getImageUrl(item.icon);
                  return (
                    <article key={`${item.title}-${index}`} className="rounded-2xl border border-zinc-200 p-6">
                      {icon && (
                        <CmsImage
                          src={icon}
                          alt={getImageAlt(item.icon, item.title || "")}
                          width={64}
                          height={64}
                          className="mb-5 h-16 w-16 object-contain"
                        />
                      )}
                      <CmsText as="h3" value={item.title} className="text-xl font-semibold" />
                      <CmsText value={item.description} className="mt-3 text-base leading-7 text-zinc-600" />
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {(fields?.aiTechLeadersHeading || leaders.length > 0) && (
        <section className="border-t border-zinc-100 bg-zinc-50">
          <div className="mx-auto w-full max-w-6xl px-6 py-20">
            <CmsText
              as="h2"
              value={fields?.aiTechLeadersHeading}
              className="text-3xl font-semibold tracking-tight md:text-4xl"
            />
            {leaders.length > 0 && (
              <div className="mt-10 grid gap-6 sm:grid-cols-3">
                {leaders.map((leader, index) => {
                  const logo = getImageUrl(leader.logo);
                  return (
                    <article key={`${leader.name}-${index}`} className="flex min-h-40 flex-col items-center justify-center rounded-2xl bg-white p-8 text-center">
                      {logo && (
                        <CmsImage
                          src={logo}
                          alt={getImageAlt(leader.logo, leader.name || "Industry leader")}
                          width={220}
                          height={100}
                          className="max-h-20 w-auto object-contain"
                        />
                      )}
                      {leader.name && <p className="mt-4 font-semibold">{leader.name}</p>}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {(fields?.aiTechServicesHeading || fields?.aiTechServicesIntro || services.length > 0) && (
        <section className="border-t border-zinc-100">
          <div className="mx-auto w-full max-w-6xl px-6 py-20">
            <CmsText
              as="h2"
              value={fields?.aiTechServicesHeading}
              className="text-3xl font-semibold tracking-tight md:text-4xl"
            />
            <CmsText
              value={fields?.aiTechServicesIntro}
              className="mt-5 max-w-3xl text-lg leading-8 text-zinc-600"
            />
            {services.length > 0 && (
              <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 md:grid-cols-2">
                {services.map((service, index) => {
                  const content = (
                    <>
                      <span className="text-sm font-medium text-zinc-400">0{index + 1}</span>
                      <CmsText as="h3" value={service.title} className="mt-4 text-2xl font-semibold" />
                      <CmsText value={service.description} className="mt-3 text-base leading-7 text-zinc-600" />
                    </>
                  );

                  return service.url ? (
                    <a
                      key={`${service.title}-${index}`}
                      href={service.url}
                      className="flex min-h-72 flex-col bg-white p-8 transition hover:bg-zinc-50"
                    >
                      {content}
                    </a>
                  ) : (
                    <article key={`${service.title}-${index}`} className="flex min-h-72 flex-col bg-white p-8">
                      {content}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {(fields?.aiTechPartnerHeading || fields?.aiTechPartnerDescription || fields?.aiTechPartnerCtaUrl || partnerImage) && (
        <section className="border-t border-zinc-100 bg-zinc-950 text-white">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
            <div>
              <CmsText
                as="h2"
                value={fields?.aiTechPartnerHeading}
                className="text-3xl font-semibold tracking-tight md:text-4xl"
              />
              <CmsText
                value={fields?.aiTechPartnerDescription}
                className="mt-5 text-lg leading-8 text-white/75"
              />
              {fields?.aiTechPartnerCtaUrl && fields?.aiTechPartnerCtaLabel && (
                <a
                  href={fields.aiTechPartnerCtaUrl}
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950"
                >
                  {fields.aiTechPartnerCtaLabel}
                </a>
              )}
            </div>
            {partnerImage && (
              <CmsImage
                src={partnerImage}
                alt={getImageAlt(fields?.aiTechPartnerImage ?? null, fields?.aiTechPartnerHeading || "Partner")}
                width={900}
                height={700}
                className="h-auto w-full rounded-xl object-cover"
              />
            )}
          </div>
        </section>
      )}

      {(fields?.aiTechFinalCtaHeading || fields?.aiTechFinalCtaDescription || fields?.aiTechFinalCtaButtonUrl) && (
        <section className="border-t border-zinc-100">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start px-6 py-20">
            <CmsText
              as="h2"
              value={fields?.aiTechFinalCtaHeading}
              className="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl"
            />
            <CmsText
              value={fields?.aiTechFinalCtaDescription}
              className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600"
            />
            {fields?.aiTechFinalCtaButtonUrl && fields?.aiTechFinalCtaButtonLabel && (
              <a
                href={fields.aiTechFinalCtaButtonUrl}
                className="mt-8 inline-flex items-center justify-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white"
              >
                {fields.aiTechFinalCtaButtonLabel}
              </a>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
