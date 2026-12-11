const endpoint =
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ||
  "https://dev-position2-headless.pantheonsite.io/graphql";

const query = `
  query {
    page(id: "/ux-due-diligence/", idType: URI) {
      title
      uri
      uxDueDiligenceFields {
        bannerHeading
        getHeading
        processHeading
        bottomCtaHeading
      }
    }
  }
`;

const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 40000);

try {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
    signal: controller.signal,
  });
  const json = await res.json();
  console.log(JSON.stringify(json, null, 2));
} catch (error) {
  console.error(String(error));
  process.exitCode = 1;
} finally {
  clearTimeout(timer);
}
