import { CmsImage } from "@/components/CmsImage";
import { CmsLink } from "@/components/CmsLink";
import { CmsText } from "@/components/CmsText";
import {
  getGetCards,
  getImageAlt,
  getImageUrl,
  getProcessSteps,
  getUxDueDiligencePage,
  getValueCards,
  pickLink,
  pickText,
  UXDD_TEMPLATE,
} from "@/lib/ux-due-diligence";

export const instant = false;

export default async function UxDueDiligencePage() {
  const data = await getUxDueDiligencePage();
  const page = data.page;
  const fields = page?.uxDueDiligenceFields;

  const bannerHeading = pickText(
    fields?.bannerHeading,
    UXDD_TEMPLATE.bannerHeading,
  );
  const bannerDescription = pickText(
    fields?.bannerDescription,
    UXDD_TEMPLATE.bannerDescription,
  );
  const primaryCta = pickLink(
    fields?.primaryCtaButton ?? null,
    UXDD_TEMPLATE.primaryCta,
  );
  const secondaryCta = fields?.secondaryCtaButton?.url
    ? fields.secondaryCtaButton
    : null;

  const whyHeading = pickText(fields?.whyHeading, UXDD_TEMPLATE.whyHeading);
  const whyDescription = pickText(
    fields?.whyDescription,
    UXDD_TEMPLATE.whyDescription,
  );
  const getHeading = pickText(fields?.getHeading, UXDD_TEMPLATE.getHeading);
  const valueHeading = pickText(
    fields?.valueHeading,
    UXDD_TEMPLATE.valueHeading,
  );
  const valueDescription = pickText(
    fields?.valueDescription,
    UXDD_TEMPLATE.valueDescription,
  );
  const processHeading = pickText(
    fields?.processHeading,
    UXDD_TEMPLATE.processHeading,
  );
  const bottomCtaHeading = pickText(
    fields?.bottomCtaHeading,
    UXDD_TEMPLATE.bottomCtaHeading,
  );
  const bottomCtaDescription = pickText(
    fields?.bottomCtaDescription,
    UXDD_TEMPLATE.bottomCtaDescription,
  );
  const bottomCta = pickLink(
    fields?.bottomCtaButton ?? null,
    UXDD_TEMPLATE.bottomCta,
  );

  const desktopImage = getImageUrl(fields?.desktopBannerImage ?? null);
  const mobileImage = getImageUrl(fields?.mobileBannerImage ?? null);
  const bannerAlt = getImageAlt(
    fields?.desktopBannerImage ?? null,
    bannerHeading,
  );
  const whyImage = getImageUrl(fields?.whyImage ?? null);
  const getCards = getGetCards(fields);
  const valueCards = getValueCards(fields);
  const processSteps = getProcessSteps(fields);
  const hasHeroMedia = Boolean(desktopImage || mobileImage);

  return (
    <main className="min-h-screen text-ink">
      <section className="relative overflow-hidden">
        {hasHeroMedia ? (
          <div className="absolute inset-0 z-0">
            {desktopImage && (
              <CmsImage
                src={desktopImage}
                alt={bannerAlt}
                fill
                priority
                className="hidden object-cover md:block"
                sizes="100vw"
              />
            )}
            {(mobileImage || desktopImage) && (
              <CmsImage
                src={mobileImage || desktopImage!}
                alt={bannerAlt}
                fill
                priority
                className="object-cover md:hidden"
                sizes="100vw"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/55 to-[rgba(15,143,127,0.35)]" />
          </div>
        ) : (
          <div className="absolute inset-0 z-0 hero-mesh" />
        )}

        <div className="site-shell relative z-10 flex min-h-[78vh] flex-col justify-center gap-7 py-24 text-white">
          <p className="eyebrow reveal text-white/75 before:bg-accent">
            UX Due Diligence
          </p>
          <CmsText
            as="h1"
            value={bannerHeading}
            className="reveal reveal-delay-1 max-w-4xl font-display text-5xl font-semibold leading-[1.05] md:text-6xl"
          />
          <CmsText
            value={bannerDescription}
            className="reveal reveal-delay-2 max-w-2xl text-lg leading-8 text-white/80"
          />
          <div className="reveal reveal-delay-3 flex flex-wrap gap-3">
            <CmsLink link={primaryCta} className="btn-light" />
            {secondaryCta && (
              <CmsLink link={secondaryCta} className="btn-ghost-light" />
            )}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-[var(--line)]">
        <div className="site-shell grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow">Why it matters</p>
            <CmsText
              as="h2"
              value={whyHeading}
              className="mt-3 font-display text-3xl font-semibold md:text-4xl"
            />
            <CmsText
              value={whyDescription}
              className="mt-4 text-lg leading-8 text-muted"
            />
          </div>
          {whyImage ? (
            <div className="media-frame">
              <CmsImage
                src={whyImage}
                alt={getImageAlt(fields?.whyImage ?? null, whyHeading)}
                width={900}
                height={700}
                className="h-auto w-full object-cover"
              />
            </div>
          ) : (
            <div className="flex min-h-64 items-center justify-center rounded-[1.5rem] border border-dashed border-[var(--line)] bg-paper-deep text-sm text-muted">
              Add Why section image in CMS
            </div>
          )}
        </div>
      </section>

      <section className="section-pad border-t border-[var(--line)] bg-paper-deep/55">
        <div className="site-shell">
          <p className="eyebrow">Deliverables</p>
          <CmsText
            as="h2"
            value={getHeading}
            className="mt-3 font-display text-3xl font-semibold md:text-4xl"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {getCards.map((card, index) => {
              const icon = getImageUrl(card.icon);
              return (
                <article key={`${card.title}-${index}`} className="panel-card">
                  {icon ? (
                    <CmsImage
                      src={icon}
                      alt={getImageAlt(card.icon, card.title || "")}
                      width={48}
                      height={48}
                      className="h-12 w-12 object-contain"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent-deep">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  )}
                  <CmsText
                    as="h3"
                    value={card.title}
                    className="mt-5 font-display text-xl font-semibold"
                  />
                  <CmsText
                    value={card.description}
                    className="mt-3 text-base leading-7 text-muted"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-[var(--line)]">
        <div className="site-shell">
          <div className="max-w-3xl">
            <p className="eyebrow">Investment outcomes</p>
            <CmsText
              as="h2"
              value={valueHeading}
              className="mt-3 font-display text-3xl font-semibold md:text-4xl"
            />
            <CmsText
              value={valueDescription}
              className="mt-4 text-lg leading-8 text-muted"
            />
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {valueCards.map((card, index) => {
              const icon = getImageUrl(card.icon);
              return (
                <article key={`${card.title}-${index}`} className="panel-card">
                  {icon ? (
                    <CmsImage
                      src={icon}
                      alt={getImageAlt(card.icon, card.title || "")}
                      width={48}
                      height={48}
                      className="h-12 w-12 object-contain"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent-deep">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  )}
                  <CmsText
                    as="h3"
                    value={card.title}
                    className="mt-5 font-display text-xl font-semibold"
                  />
                  <CmsText
                    value={card.description}
                    className="mt-3 text-base leading-7 text-muted"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-[var(--line)] hero-mesh text-white">
        <div className="site-shell">
          <p className="eyebrow text-white/70 before:bg-accent">Process</p>
          <CmsText
            as="h2"
            value={processHeading}
            className="mt-3 font-display text-3xl font-semibold md:text-4xl"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => {
              const image = getImageUrl(step.image);
              return (
                <article
                  key={`${step.title}-${index}`}
                  className="panel-card-dark"
                >
                  <p className="text-xs font-bold tracking-[0.2em] text-accent">
                    {step.numberLabel || String(index + 1).padStart(2, "0")}
                  </p>
                  <CmsText
                    as="h3"
                    value={step.title}
                    className="mt-4 font-display text-xl font-semibold"
                  />
                  <CmsText
                    value={step.description}
                    className="mt-3 text-base leading-7 text-white/70"
                  />
                  {image && (
                    <div className="media-frame mt-5">
                      <CmsImage
                        src={image}
                        alt={getImageAlt(step.image, step.title || "")}
                        width={640}
                        height={400}
                        className="h-36 w-full object-cover"
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-[var(--line)] bg-paper-deep/50">
        <div className="site-shell">
          <CmsText
            as="h2"
            value={bottomCtaHeading}
            className="max-w-3xl font-display text-3xl font-semibold md:text-4xl"
          />
          {bottomCtaDescription && (
            <CmsText
              value={bottomCtaDescription}
              className="mt-5 max-w-2xl text-lg leading-8 text-muted"
            />
          )}
          <div className="mt-8">
            <CmsLink link={bottomCta} className="btn-primary" />
          </div>
        </div>
      </section>

      {!fields && (
        <p className="border-t border-amber-200 bg-amber-50 px-6 py-3 text-center text-sm text-amber-800">
          Showing template content. Import ACF fields and fill the WordPress
          page <code>/ux-due-diligence</code> to replace this with CMS data.
        </p>
      )}
    </main>
  );
}
