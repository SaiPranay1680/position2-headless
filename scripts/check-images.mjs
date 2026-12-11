const endpoint =
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ||
  "https://dev-position2-headless.pantheonsite.io/graphql";

const query = `
  query {
    page(id: "/", idType: URI) {
      homePageFields {
        desktopBannerImage { node { sourceUrl mediaItemUrl } }
        changeCard1 { icon { node { sourceUrl } } }
        compoundingImage { node { sourceUrl } }
      }
    }
  }
`;

const res = await fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ query }),
});
const json = await res.json();
const fields = json.data?.page?.homePageFields;
const urls = [
  fields?.desktopBannerImage?.node?.sourceUrl,
  fields?.desktopBannerImage?.node?.mediaItemUrl,
  fields?.changeCard1?.icon?.node?.sourceUrl,
  fields?.compoundingImage?.node?.sourceUrl,
].filter(Boolean);

console.log("URLS", JSON.stringify(urls, null, 2));

for (const url of urls) {
  try {
    const host = new URL(url).hostname;
    const img = await fetch(url, { method: "GET", redirect: "follow" });
    const type = img.headers.get("content-type");
    console.log(
      JSON.stringify({
        url,
        host,
        status: img.status,
        contentType: type,
        ok: img.ok && Boolean(type?.startsWith("image/")),
      }),
    );
  } catch (error) {
    console.log(JSON.stringify({ url, error: String(error) }));
  }
}
