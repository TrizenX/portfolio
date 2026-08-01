import { education, jobs, openSource, profile, skillGroups } from "@/data/profile";

/**
 * JSON-LD identity graph.
 *
 * The point is to state, in a form a crawler reads rather than infers, who the
 * author of viparse is. Without it a search engine has only the ASCII handle
 * `minhtridinh` to work from, and expanding that into a Vietnamese name is
 * ambiguous — `dinh` is as plausibly a given name as a family name.
 *
 * The SoftwareApplication node reuses the exact `@id` that viparse.trizenx.com
 * publishes for itself, so the two sites describe one entity rather than two
 * lookalikes, and the `author` edge carries the identity across.
 */
export function StructuredData({ siteUrl }: { siteUrl: string }) {
  const personId = `${siteUrl}/#person`;
  const currentJob = jobs[0];

  const graph = [
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      alternateName: "Kayden",
      jobTitle: "Senior Applied AI Engineer",
      description: profile.summary,
      url: siteUrl,
      image: `${siteUrl}${profile.portrait}`,
      email: `mailto:${profile.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ho Chi Minh City",
        addressCountry: "VN",
      },
      worksFor: { "@type": "Organization", name: currentJob.company },
      alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
      knowsAbout: skillGroups.flatMap((g) => g.items),
      // Profiles that are the same person elsewhere — not projects they own.
      sameAs: [profile.github, profile.linkedin, profile.org],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${profile.name} — Portfolio`,
      inLanguage: "en",
      author: { "@id": personId },
      publisher: { "@id": personId },
    },
    {
      "@type": "SoftwareApplication",
      // Deliberately the viparse site's own @id, not one scoped to this domain.
      "@id": "https://viparse.trizenx.com#software",
      name: openSource.name,
      description: openSource.description,
      url: openSource.href,
      codeRepository: openSource.repo,
      downloadUrl: openSource.pypi,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, macOS, Windows",
      programmingLanguage: "Python",
      license: "https://opensource.org/licenses/MIT",
      author: { "@id": personId },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  ];

  return (
    <script
      type="application/ld+json"
      // Built from local constants only, never from user input.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}
