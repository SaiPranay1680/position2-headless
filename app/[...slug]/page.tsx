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

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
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
    <main className="min-h-screen text-ink">
      <section className="relative overflow-hidden">
        {heroImage ? (
          <div className="absolute inset-0 z-0">
            <CmsImage
              src={heroImage}
              alt={getImageAlt(
                fields?.aiTechHeroImage ?? null,
                fields?.aiTechHeroHeading || page.title,
              )}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-[rgba(15,143,127,0.28)]" />
          </div>
        ) : (
          <div className="absolute inset-0 z-0 hero-mesh" />
        )}

        <div className="site-shell relative z-10 flex min-h-[78vh] flex-col justify-center py-24 text-white">
          <p className="eyebrow reveal text-white/75 before:bg-accent">AI Tech</p>
          <CmsText
            as="h1"
            value={fields?.aiTechHeroHeading ?? page.title}
            className="reveal reveal-delay-1 mt-3 max-w-4xl font-display text-5xl font-semibold leading-[1.05] md:text-6xl"
          />
          <CmsText
            value={fields?.aiTechHeroDescription}
            className="reveal reveal-delay-2 mt-6 max-w-2xl text-lg leading-8 text-white/80"
          />
          {fields?.aiTechHeroCtaUrl && fields?.aiTechHeroCtaLabel && (
            <a
              href={fields.aiTechHeroCtaUrl}
              className="btn-light reveal reveal-delay-3 mt-8 w-fit"
            >
              {fields.aiTechHeroCtaLabel}
            </a>
          )}
        </div>
      </section>

      {(fields?.aiTechFormulaHeading ||
        fields?.aiTechFormulaIntro ||
        formulaItems.length > 0) && (
        <section className="section-pad border-t border-[var(--line)]">
          <div className="site-shell">
            <p className="eyebrow">Growth formula</p>
            <CmsText
              as="h2"
              value={fields?.aiTechFormulaHeading}
              className="mt-3 max-w-3xl font-display text-3xl font-semibold md:text-4xl"
            />
            <CmsText
              value={fields?.aiTechFormulaIntro}
              className="mt-5 max-w-3xl text-lg leading-8 text-muted"
            />
            {formulaItems.length > 0 && (
              <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {formulaItems.map((item, index) => {
                  const icon = getImageUrl(item.icon);
                  return (
                    <article
                      key={`${item.title}-${index}`}
                      className="panel-card"
                    >
                      {icon ? (
                        <CmsImage
                          src={icon}
                          alt={getImageAlt(item.icon, item.title || "")}
                          width={64}
                          height={64}
                          className="mb-5 h-16 w-16 object-contain"
                        />
                      ) : (
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent-deep">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                      )}
                      <CmsText
                        as="h3"
                        value={item.title}
                        className="font-display text-xl font-semibold"
                      />
                      <CmsText
                        value={item.description}
                        className="mt-3 text-base leading-7 text-muted"
                      />
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {(fields?.aiTechLeadersHeading || leaders.length > 0) && (
        <section className="section-pad border-t border-[var(--line)] bg-paper-deep/55">
          <div className="site-shell">
            <p className="eyebrow">Trusted by</p>
            <CmsText
              as="h2"
              value={fields?.aiTechLeadersHeading}
              className="mt-3 font-display text-3xl font-semibold md:text-4xl"
            />
            {leaders.length > 0 && (
              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {leaders.map((leader, index) => {
                  const logo = getImageUrl(leader.logo);
                  return (
                    <article
                      key={`${leader.name}-${index}`}
                      className="panel-card flex min-h-40 flex-col items-center justify-center text-center"
                    >
                      {logo && (
                        <CmsImage
                          src={logo}
                          alt={getImageAlt(
                            leader.logo,
                            leader.name || "Industry leader",
                          )}
                          width={220}
                          height={100}
                          className="max-h-20 w-auto object-contain"
                        />
                      )}
                      {leader.name && (
                        <p className="mt-4 font-semibold text-ink">
                          {leader.name}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {(fields?.aiTechServicesHeading ||
        fields?.aiTechServicesIntro ||
        services.length > 0) && (
        <section className="section-pad border-t border-[var(--line)]">
          <div className="site-shell">
            <p className="eyebrow">Services</p>
            <CmsText
              as="h2"
              value={fields?.aiTechServicesHeading}
              className="mt-3 font-display text-3xl font-semibold md:text-4xl"
            />
            <CmsText
              value={fields?.aiTechServicesIntro}
              className="mt-5 max-w-3xl text-lg leading-8 text-muted"
            />
            {services.length > 0 && (
              <div className="mt-12 grid gap-5 md:grid-cols-2">
                {services.map((service, index) => {
                  const content = (
                    <>
                      <span className="text-xs font-bold tracking-[0.18em] text-accent-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <CmsText
                        as="h3"
                        value={service.title}
                        className="mt-4 font-display text-2xl font-semibold"
                      />
                      <CmsText
                        value={service.description}
                        className="mt-3 text-base leading-7 text-muted"
                      />
                    </>
                  );

                  return service.url ? (
                    <a
                      key={`${service.title}-${index}`}
                      href={service.url}
                      className="panel-card flex min-h-64 flex-col"
                    >
                      {content}
                    </a>
                  ) : (
                    <article
                      key={`${service.title}-${index}`}
                      className="panel-card flex min-h-64 flex-col"
                    >
                      {content}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {(fields?.aiTechPartnerHeading ||
        fields?.aiTechPartnerDescription ||
        fields?.aiTechPartnerCtaUrl ||
        partnerImage) && (
        <section className="section-pad border-t border-[var(--line)] hero-mesh text-white">
          <div className="site-shell grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="eyebrow text-white/70 before:bg-accent">Partner</p>
              <CmsText
                as="h2"
                value={fields?.aiTechPartnerHeading}
                className="mt-3 font-display text-3xl font-semibold md:text-4xl"
              />
              <CmsText
                value={fields?.aiTechPartnerDescription}
                className="mt-5 text-lg leading-8 text-white/75"
              />
              {fields?.aiTechPartnerCtaUrl && fields?.aiTechPartnerCtaLabel && (
                <a
                  href={fields.aiTechPartnerCtaUrl}
                  className="btn-light mt-8 inline-flex"
                >
                  {fields.aiTechPartnerCtaLabel}
                </a>
              )}
            </div>
            {partnerImage && (
              <div className="media-frame">
                <CmsImage
                  src={partnerImage}
                  alt={getImageAlt(
                    fields?.aiTechPartnerImage ?? null,
                    fields?.aiTechPartnerHeading || "Partner",
                  )}
                  width={900}
                  height={700}
                  className="h-auto w-full object-cover"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {(fields?.aiTechFinalCtaHeading ||
        fields?.aiTechFinalCtaDescription ||
        fields?.aiTechFinalCtaButtonUrl) && (
        <section className="section-pad border-t border-[var(--line)] bg-paper-deep/50">
          <div className="site-shell">
            <CmsText
              as="h2"
              value={fields?.aiTechFinalCtaHeading}
              className="max-w-3xl font-display text-3xl font-semibold md:text-5xl"
            />
            <CmsText
              value={fields?.aiTechFinalCtaDescription}
              className="mt-5 max-w-2xl text-lg leading-8 text-muted"
            />
            {fields?.aiTechFinalCtaButtonUrl &&
              fields?.aiTechFinalCtaButtonLabel && (
                <a
                  href={fields.aiTechFinalCtaButtonUrl}
                  className="btn-primary mt-8 inline-flex"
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
