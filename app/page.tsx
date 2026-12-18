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
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/25" />
          </div>
        ) : (
          <div className="absolute inset-0 z-0 hero-mesh" />
        )}

        <div className="site-shell relative z-10 flex min-h-[78vh] flex-col justify-center gap-7 py-24">
          <p className="eyebrow reveal text-white/80 before:bg-accent">
            {page?.title ?? "Home"}
          </p>
          <CmsText
            as="h1"
            value={fields?.bannerHeading ?? page?.title ?? "Home"}
            className="reveal reveal-delay-1 max-w-4xl font-display text-5xl font-semibold leading-[1.05] text-white md:text-6xl"
          />
          <CmsText
            value={fields?.bannerDescription}
            className="reveal reveal-delay-2 max-w-2xl text-lg leading-8 text-white/80"
          />
          <div className="reveal reveal-delay-3 flex flex-wrap gap-3">
            <CmsLink link={fields?.primaryCtaButton ?? null} className="btn-light" />
            <CmsLink
              link={fields?.secondaryCtaButton ?? null}
              className="btn-ghost-light"
            />
          </div>
          <div className="reveal reveal-delay-4 accent-line" />
        </div>
      </section>

      {(fields?.problemHeading || fields?.problemDescription) && (
        <section className="section-pad border-t border-[var(--line)] bg-paper-deep/60">
          <div className="site-shell max-w-3xl">
            <CmsText
              as="h2"
              value={fields?.problemHeading}
              className="font-display text-3xl font-semibold md:text-4xl"
            />
            <CmsText
              value={fields?.problemDescription}
              className="mt-5 text-lg leading-8 text-muted"
            />
          </div>
        </section>
      )}

      {(fields?.changesHeading ||
        fields?.changesDescription ||
        changeCards.length > 0) && (
        <section className="section-pad border-t border-[var(--line)]">
          <div className="site-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">Connected growth</p>
              <CmsText
                as="h2"
                value={fields?.changesHeading}
                className="mt-3 font-display text-3xl font-semibold md:text-4xl"
              />
              <CmsText
                value={fields?.changesDescription}
                className="mt-4 text-lg leading-8 text-muted"
              />
            </div>

            {changeCards.length > 0 && (
              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {changeCards.map((card, index) => {
                  const icon = getImageUrl(card.icon);
                  return (
                    <article
                      key={`${card.title}-${index}`}
                      className="panel-card"
                      style={{ animationDelay: `${index * 80}ms` }}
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
            )}
          </div>
        </section>
      )}

      {(fields?.systemHeading ||
        fields?.systemSubheading ||
        systemLayers.length > 0) && (
        <section className="section-pad border-t border-[var(--line)] hero-mesh text-white">
          <div className="site-shell">
            <div className="max-w-3xl">
              <p className="eyebrow text-white/70 before:bg-accent">System</p>
              <CmsText
                as="h2"
                value={fields?.systemHeading}
                className="mt-3 font-display text-3xl font-semibold md:text-4xl"
              />
              <CmsText
                value={fields?.systemSubheading}
                className="mt-4 text-lg leading-8 text-white/75"
              />
            </div>

            {systemLayers.length > 0 && (
              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {systemLayers.map((layer, index) => {
                  const image = getImageUrl(layer.image);
                  return (
                    <article
                      key={`${layer.title}-${index}`}
                      className="panel-card-dark"
                    >
                      <p className="text-xs font-bold tracking-[0.2em] text-accent">
                        {layer.numberLabel ||
                          String(index + 1).padStart(2, "0")}
                      </p>
                      <CmsText
                        as="h3"
                        value={layer.title}
                        className="mt-4 font-display text-2xl font-semibold"
                      />
                      <CmsText
                        value={layer.description}
                        className="mt-3 text-base leading-7 text-white/70"
                      />
                      <CmsText
                        value={layer.footnote}
                        className="mt-4 text-sm font-medium text-white/90"
                      />
                      {image && (
                        <div className="media-frame mt-5">
                          <CmsImage
                            src={image}
                            alt={getImageAlt(layer.image, layer.title || "")}
                            width={640}
                            height={400}
                            className="h-44 w-full object-cover"
                          />
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {(fields?.compoundingHeading ||
        fields?.compoundingDescription ||
        fields?.compoundingCta?.url) && (
        <section className="section-pad border-t border-[var(--line)]">
          <div className="site-shell grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="eyebrow">Advantage</p>
              <CmsText
                as="h2"
                value={fields?.compoundingHeading}
                className="mt-3 font-display text-3xl font-semibold md:text-4xl"
              />
              <CmsText
                value={fields?.compoundingDescription}
                className="mt-4 text-lg leading-8 text-muted"
              />
              <div className="mt-7">
                <CmsLink
                  link={fields?.compoundingCta ?? null}
                  className="btn-primary"
                />
              </div>
            </div>
            {compoundingImage && (
              <div className="media-frame float-soft">
                <CmsImage
                  src={compoundingImage}
                  alt={getImageAlt(
                    fields?.compoundingImage ?? null,
                    fields?.compoundingHeading || "",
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

      {(fields?.industriesHeading ||
        fields?.industriesDescription ||
        industryCards.length > 0) && (
        <section className="section-pad border-t border-[var(--line)] bg-paper-deep/50">
          <div className="site-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">Industries</p>
              <CmsText
                as="h2"
                value={fields?.industriesHeading}
                className="mt-3 font-display text-3xl font-semibold md:text-4xl"
              />
              <CmsText
                value={fields?.industriesDescription}
                className="mt-4 text-lg leading-8 text-muted"
              />
            </div>

            {industryCards.length > 0 && (
              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {industryCards.map((card, index) => {
                  const image = getImageUrl(card.image);
                  const content = (
                    <>
                      {image && (
                        <div className="media-frame mb-5">
                          <CmsImage
                            src={image}
                            alt={getImageAlt(card.image, card.title || "")}
                            width={640}
                            height={400}
                            className="h-44 w-full object-cover"
                          />
                        </div>
                      )}
                      {card.label && (
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-deep">
                          {card.label}
                        </p>
                      )}
                      <CmsText
                        as="h3"
                        value={card.title}
                        className="mt-2 font-display text-xl font-semibold"
                      />
                      <CmsText
                        value={card.description}
                        className="mt-3 text-base leading-7 text-muted"
                      />
                      {(card.impactLabel || card.impactText) && (
                        <div className="mt-5 border-t border-[var(--line)] pt-4">
                          <CmsText
                            value={card.impactLabel}
                            className="text-sm font-medium text-muted"
                          />
                          <CmsText
                            value={card.impactText}
                            className="mt-1 text-base leading-7 text-ink"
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
                        className="panel-card block"
                      >
                        {content}
                      </a>
                    );
                  }

                  return (
                    <article
                      key={`${card.title}-${index}`}
                      className="panel-card"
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

      {(fields?.insightsHeading || insightCards.length > 0) && (
        <section className="section-pad border-t border-[var(--line)]">
          <div className="site-shell">
            <p className="eyebrow">Insights</p>
            <CmsText
              as="h2"
              value={fields?.insightsHeading}
              className="mt-3 font-display text-3xl font-semibold md:text-4xl"
            />

            {insightCards.length > 0 && (
              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {insightCards.map((card, index) => {
                  const image = getImageUrl(card.image);
                  const body = (
                    <>
                      {image && (
                        <div className="media-frame mb-5">
                          <CmsImage
                            src={image}
                            alt={getImageAlt(card.image, card.title || "")}
                            width={640}
                            height={400}
                            className="h-44 w-full object-cover"
                          />
                        </div>
                      )}
                      {card.typeLabel && (
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-deep">
                          {card.typeLabel}
                        </p>
                      )}
                      <CmsText
                        as="h3"
                        value={card.title}
                        className="mt-2 font-display text-xl font-semibold"
                      />
                      <CmsText
                        value={card.metaText}
                        className="mt-2 text-sm text-muted"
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
                        className="panel-card block"
                      >
                        {body}
                      </a>
                    );
                  }

                  return (
                    <article
                      key={`${card.title}-${index}`}
                      className="panel-card"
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

      {(fields?.bottomCtaHeading ||
        fields?.bottomCtaDescription ||
        fields?.bottomCtaButton?.url) && (
        <section className="section-pad border-t border-[var(--line)] hero-mesh text-white">
          <div className="site-shell">
            <CmsText
              as="h2"
              value={fields?.bottomCtaHeading}
              className="max-w-3xl font-display text-3xl font-semibold md:text-5xl"
            />
            <CmsText
              value={fields?.bottomCtaDescription}
              className="mt-5 max-w-2xl text-lg leading-8 text-white/75"
            />
            <div className="mt-8">
              <CmsLink
                link={fields?.bottomCtaButton ?? null}
                className="btn-light"
              />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
