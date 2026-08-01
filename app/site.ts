// The canonical origin, shared by the metadata, robots.txt and the sitemap so
// they cannot drift apart. Production sets NEXT_PUBLIC_SITE_URL.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio.trizenx.com";
