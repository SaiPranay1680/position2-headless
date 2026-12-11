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

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      {/* Banner */}
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        {(desktopImage || mobileImage) && (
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
            <div className="absolute inset-0 bg-black/45" />
          </div>
        )}

        <div className="relative z-10 mx-auto flex min-h-[70vh] w-full max-w-5xl flex-col justify-center gap-6 px-6 py-20">
          <CmsText
            as="h1"
            value={bannerHeading}
            className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl"
          />
          <CmsText
            value={bannerDescription}
            className="max-w-2xl text-lg leading-8 text-white/85"
          />
          <div className="flex flex-wrap gap-3">
            <CmsLink
              link={primaryCta}
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-medium text-zinc-950"
            />
            {secondaryCta && (
              <CmsLink
                link={secondaryCta}
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-5 py-3 text-sm font-medium text-white"
              />
            )}
          </div>
        </div>
      </section>

      {/* Why UX/UI Matters */}
      <section className="border-t border-zinc-100">
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          <div className="flex flex-col gap-4">
            <CmsText
              as="h2"
              value={whyHeading}
              className="text-3xl font-semibold tracking-tight"
            />
            <CmsText
              value={whyDescription}
              className="text-lg leading-8 text-zinc-600"
            />
          </div>
          {whyImage ? (
            <CmsImage
              src={whyImage}
              alt={getImageAlt(fields?.whyImage ?? null, whyHeading)}
              width={900}
              height={700}
              className="h-auto w-full rounded-xl object-cover"
            />
          ) : (
            <div className="flex min-h-64 items-center justify-center rounded-xl bg-zinc-100 text-sm text-zinc-500">
              Add Why section image in CMS
            </div>
          )}
        </div>
      </section>

      {/* What You'll Get */}
      <section className="border-t border-zinc-100 bg-zinc-50">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-20">
          <CmsText
            as="h2"
            value={getHeading}
            className="text-3xl font-semibold tracking-tight"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {getCards.map((card, index) => {
              const icon = getImageUrl(card.icon);
              return (
                <article
                  key={`${card.title}-${index}`}
                  className="flex flex-col gap-3 rounded-xl bg-white p-5"
                >
                  {icon ? (
                    <CmsImage
                      src={icon}
                      alt={getImageAlt(card.icon, card.title || "")}
                      width={48}
                      height={48}
                      className="h-12 w-12 object-contain"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-500">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  )}
                  <CmsText
                    as="h3"
                    value={card.title}
                    className="text-xl font-semibold"
                  />
                  <CmsText
                    value={card.description}
                    className="text-base leading-7 text-zinc-600"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How This Drives Value */}
      <section className="border-t border-zinc-100">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-20">
          <div className="flex max-w-3xl flex-col gap-4">
            <CmsText
              as="h2"
              value={valueHeading}
              className="text-3xl font-semibold tracking-tight"
            />
            <CmsText
              value={valueDescription}
              className="text-lg leading-8 text-zinc-600"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {valueCards.map((card, index) => {
              const icon = getImageUrl(card.icon);
              return (
                <article
                  key={`${card.title}-${index}`}
                  className="flex flex-col gap-3"
                >
                  {icon ? (
                    <CmsImage
                      src={icon}
                      alt={getImageAlt(card.icon, card.title || "")}
                      width={48}
                      height={48}
                      className="h-12 w-12 object-contain"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-500">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  )}
                  <CmsText
                    as="h3"
                    value={card.title}
                    className="text-xl font-semibold"
                  />
                  <CmsText
                    value={card.description}
                    className="text-base leading-7 text-zinc-600"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Phase Audit Process */}
      <section className="border-t border-zinc-100 bg-zinc-950 text-white">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-20">
          <CmsText
            as="h2"
            value={processHeading}
            className="text-3xl font-semibold tracking-tight"
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => {
              const image = getImageUrl(step.image);
              return (
                <article
                  key={`${step.title}-${index}`}
                  className="flex flex-col gap-3"
                >
                  <p className="text-sm tracking-[0.2em] text-white/50">
                    {step.numberLabel || String(index + 1).padStart(2, "0")}
                  </p>
                  <CmsText
                    as="h3"
                    value={step.title}
                    className="text-xl font-semibold"
                  />
                  <CmsText
                    value={step.description}
                    className="text-base leading-7 text-white/75"
                  />
                  {image && (
                    <CmsImage
                      src={image}
                      alt={getImageAlt(step.image, step.title || "")}
                      width={640}
                      height={400}
                      className="mt-2 h-auto w-full rounded-lg object-cover"
                    />
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-zinc-100 bg-zinc-50">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-5 px-6 py-20">
          <CmsText
            as="h2"
            value={bottomCtaHeading}
            className="max-w-3xl text-3xl font-semibold tracking-tight"
          />
          {bottomCtaDescription && (
            <CmsText
              value={bottomCtaDescription}
              className="max-w-2xl text-lg leading-8 text-zinc-600"
            />
          )}
          <CmsLink
            link={bottomCta}
            className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white"
          />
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
