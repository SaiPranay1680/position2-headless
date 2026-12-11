import { CmsImage } from "@/components/CmsImage";
import { CmsLink } from "@/components/CmsLink";
import { CmsText } from "@/components/CmsText";
import {
  getChangeCards,
  getHomePage,
  getImageAlt,
  getImageUrl,
  getIndustryCards,
  getInsightCards,
  getSystemLayers,
} from "@/lib/home";

// CMS fetch is dynamic; allow blocking render while content is loaded.
export const instant = false;

export default async function Home() {
  const data = await getHomePage();
  const page = data.page;
  const fields = page?.homePageFields;

  const desktopImage = getImageUrl(fields?.desktopBannerImage ?? null);
  const mobileImage = getImageUrl(fields?.mobileBannerImage ?? null);
  const bannerAlt = getImageAlt(
    fields?.desktopBannerImage ?? null,
    fields?.bannerHeading || page?.title || "Home banner",
  );
  const compoundingImage = getImageUrl(fields?.compoundingImage ?? null);
  const changeCards = getChangeCards(fields);
  const systemLayers = getSystemLayers(fields);
  const industryCards = getIndustryCards(fields);
  const insightCards = getInsightCards(fields);

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      {/* Banner */}
      <section className="relative overflow-hidden">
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
            value={fields?.bannerHeading ?? page?.title ?? "Home"}
            className={`max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl ${
              desktopImage || mobileImage ? "md:text-white" : ""
            }`}
          />
          <CmsText
            value={fields?.bannerDescription}
            className={`max-w-2xl text-lg leading-8 ${
              desktopImage || mobileImage
                ? "text-zinc-600 md:text-white/85"
                : "text-zinc-600"
            }`}
          />
          <div className="flex flex-wrap gap-3">
            <CmsLink
              link={fields?.primaryCtaButton ?? null}
              className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium ${
                desktopImage || mobileImage
                  ? "bg-zinc-950 text-white md:bg-white md:text-zinc-950"
                  : "bg-zinc-950 text-white"
              }`}
            />
            <CmsLink
              link={fields?.secondaryCtaButton ?? null}
              className={`inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-medium ${
                desktopImage || mobileImage
                  ? "border-zinc-300 text-zinc-950 md:border-white/40 md:text-white"
                  : "border-zinc-300 text-zinc-950"
              }`}
            />
          </div>
        </div>
      </section>

      {/* Problem */}
      {(fields?.problemHeading || fields?.problemDescription) && (
        <section className="border-t border-zinc-100 bg-zinc-50">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-20">
            <CmsText
              as="h2"
              value={fields?.problemHeading}
              className="max-w-3xl text-3xl font-semibold tracking-tight"
            />
            <CmsText
              value={fields?.problemDescription}
              className="max-w-3xl text-lg leading-8 text-zinc-600"
            />
          </div>
        </section>
      )}

      {/* What changes */}
      {(fields?.changesHeading ||
        fields?.changesDescription ||
        changeCards.length > 0) && (
        <section className="border-t border-zinc-100">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-20">
            <div className="flex max-w-3xl flex-col gap-4">
              <CmsText
                as="h2"
                value={fields?.changesHeading}
                className="text-3xl font-semibold tracking-tight"
              />
              <CmsText
                value={fields?.changesDescription}
                className="text-lg leading-8 text-zinc-600"
              />
            </div>

            {changeCards.length > 0 && (
              <div className="grid gap-6 md:grid-cols-3">
                {changeCards.map((card, index) => {
                  const icon = getImageUrl(card.icon);
                  return (
                    <article
                      key={`${card.title}-${index}`}
                      className="flex flex-col gap-3"
                    >
                      {icon && (
                        <CmsImage
                          src={icon}
                          alt={getImageAlt(card.icon, card.title || "")}
                          width={48}
                          height={48}
                          className="h-12 w-12 object-contain"
                        />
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
            )}
          </div>
        </section>
      )}

      {/* System layers */}
      {(fields?.systemHeading ||
        fields?.systemSubheading ||
        systemLayers.length > 0) && (
        <section className="border-t border-zinc-100 bg-zinc-950 text-white">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-20">
            <div className="flex max-w-3xl flex-col gap-4">
              <CmsText
                as="h2"
                value={fields?.systemHeading}
                className="text-3xl font-semibold tracking-tight"
              />
              <CmsText
                value={fields?.systemSubheading}
                className="text-lg leading-8 text-white/75"
              />
            </div>

            {systemLayers.length > 0 && (
              <div className="grid gap-8 md:grid-cols-3">
                {systemLayers.map((layer, index) => {
                  const image = getImageUrl(layer.image);
                  return (
                    <article
                      key={`${layer.title}-${index}`}
                      className="flex flex-col gap-3"
                    >
                      {layer.numberLabel && (
                        <p className="text-sm tracking-[0.2em] text-white/50">
                          {layer.numberLabel}
                        </p>
                      )}
                      <CmsText
                        as="h3"
                        value={layer.title}
                        className="text-2xl font-semibold"
                      />
                      <CmsText
                        value={layer.description}
                        className="text-base leading-7 text-white/75"
                      />
                      <CmsText
                        value={layer.footnote}
                        className="text-sm font-medium text-white/90"
                      />
                      {image && (
                        <CmsImage
                          src={image}
                          alt={getImageAlt(layer.image, layer.title || "")}
                          width={640}
                          height={400}
                          className="mt-2 h-auto w-full rounded-lg object-cover"
                        />
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Compounding advantage */}
      {(fields?.compoundingHeading ||
        fields?.compoundingDescription ||
        fields?.compoundingCta?.url) && (
        <section className="border-t border-zinc-100">
          <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
            <div className="flex flex-col gap-5">
              <CmsText
                as="h2"
                value={fields?.compoundingHeading}
                className="text-3xl font-semibold tracking-tight"
              />
              <CmsText
                value={fields?.compoundingDescription}
                className="text-lg leading-8 text-zinc-600"
              />
              <CmsLink
                link={fields?.compoundingCta ?? null}
                className="inline-flex w-fit items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white"
              />
            </div>
            {compoundingImage && (
              <CmsImage
                src={compoundingImage}
                alt={getImageAlt(
                  fields?.compoundingImage ?? null,
                  fields?.compoundingHeading || "",
                )}
                width={900}
                height={700}
                className="h-auto w-full rounded-xl object-cover"
              />
            )}
          </div>
        </section>
      )}

      {/* Industries */}
      {(fields?.industriesHeading ||
        fields?.industriesDescription ||
        industryCards.length > 0) && (
        <section className="border-t border-zinc-100 bg-zinc-50">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-20">
            <div className="flex max-w-3xl flex-col gap-4">
              <CmsText
                as="h2"
                value={fields?.industriesHeading}
                className="text-3xl font-semibold tracking-tight"
              />
              <CmsText
                value={fields?.industriesDescription}
                className="text-lg leading-8 text-zinc-600"
              />
            </div>

            {industryCards.length > 0 && (
              <div className="grid gap-6 md:grid-cols-3">
                {industryCards.map((card, index) => {
                  const image = getImageUrl(card.image);
                  const content = (
                    <>
                      {image && (
                        <CmsImage
                          src={image}
                          alt={getImageAlt(card.image, card.title || "")}
                          width={640}
                          height={400}
                          className="mb-4 h-44 w-full rounded-lg object-cover"
                        />
                      )}
                      {card.label && (
                        <p className="text-sm uppercase tracking-[0.15em] text-zinc-500">
                          {card.label}
                        </p>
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
                      {(card.impactLabel || card.impactText) && (
                        <div className="mt-3 border-t border-zinc-200 pt-3">
                          <CmsText
                            value={card.impactLabel}
                            className="text-sm font-medium text-zinc-500"
                          />
                          <CmsText
                            value={card.impactText}
                            className="text-base leading-7 text-zinc-800"
                          />
                        </div>
                      )}
                    </>
                  );

                  if (card.link?.url) {
                    return (
                      <a
                        key={`${card.title}-${index}`}
                        href={card.link.url}
                        target={card.link.target || undefined}
                        rel={
                          card.link.target === "_blank"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="flex flex-col rounded-xl bg-white p-5 transition hover:shadow-md"
                      >
                        {content}
                      </a>
                    );
                  }

                  return (
                    <article
                      key={`${card.title}-${index}`}
                      className="flex flex-col rounded-xl bg-white p-5"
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

      {/* Insights */}
      {(fields?.insightsHeading || insightCards.length > 0) && (
        <section className="border-t border-zinc-100">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-20">
            <CmsText
              as="h2"
              value={fields?.insightsHeading}
              className="text-3xl font-semibold tracking-tight"
            />

            {insightCards.length > 0 && (
              <div className="grid gap-6 md:grid-cols-3">
                {insightCards.map((card, index) => {
                  const image = getImageUrl(card.image);
                  const body = (
                    <>
                      {image && (
                        <CmsImage
                          src={image}
                          alt={getImageAlt(card.image, card.title || "")}
                          width={640}
                          height={400}
                          className="mb-4 h-44 w-full rounded-lg object-cover"
                        />
                      )}
                      {card.typeLabel && (
                        <p className="text-sm uppercase tracking-[0.15em] text-zinc-500">
                          {card.typeLabel}
                        </p>
                      )}
                      <CmsText
                        as="h3"
                        value={card.title}
                        className="text-xl font-semibold"
                      />
                      <CmsText
                        value={card.metaText}
                        className="text-sm text-zinc-500"
                      />
                    </>
                  );

                  if (card.link?.url) {
                    return (
                      <a
                        key={`${card.title}-${index}`}
                        href={card.link.url}
                        target={card.link.target || undefined}
                        rel={
                          card.link.target === "_blank"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="flex flex-col rounded-xl border border-zinc-200 p-5 transition hover:shadow-md"
                      >
                        {body}
                      </a>
                    );
                  }

                  return (
                    <article
                      key={`${card.title}-${index}`}
                      className="flex flex-col rounded-xl border border-zinc-200 p-5"
                    >
                      {body}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      {(fields?.bottomCtaHeading ||
        fields?.bottomCtaDescription ||
        fields?.bottomCtaButton?.url) && (
        <section className="border-t border-zinc-100 bg-zinc-950 text-white">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-5 px-6 py-20">
            <CmsText
              as="h2"
              value={fields?.bottomCtaHeading}
              className="max-w-3xl text-3xl font-semibold tracking-tight"
            />
            <CmsText
              value={fields?.bottomCtaDescription}
              className="max-w-2xl text-lg leading-8 text-white/75"
            />
            <CmsLink
              link={fields?.bottomCtaButton ?? null}
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-medium text-zinc-950"
            />
          </div>
        </section>
      )}
    </main>
  );
}
