import { portfolioData } from "@/data/portfolio";
import { siteConfig } from "@/data/site-config";

export function JsonLd() {
  const { identity, skills, education, experience, contact } = portfolioData;

  const sameAs = [contact.linkedinUrl, contact.githubUrl].filter(Boolean);
  const currentRole = experience.items.find((item) => item.isCurrent);
  const allSkills = skills.groups.flatMap((group) => group.items);

  const personSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.siteUrl}/#person`,
    name: identity.name,
    jobTitle: identity.title,
    description: siteConfig.defaultDescription,
    url: siteConfig.siteUrl,
    sameAs,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nashik",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    knowsAbout: allSkills,
    alumniOf: education.items.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.institution,
    })),
  };

  if (currentRole) {
    personSchema.worksFor = {
      "@type": "Organization",
      name: currentRole.company,
    };
  }

  if (contact.email) {
    personSchema.email = `mailto:${contact.email}`;
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.siteUrl}/#website`,
    url: siteConfig.siteUrl,
    name: `${identity.name} — Portfolio`,
    description: siteConfig.defaultDescription,
    author: {
      "@id": `${siteConfig.siteUrl}/#person`,
    },
  };

  const payload = [personSchema, websiteSchema];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload).replace(/</g, "\\u003c"),
      }}
    />
  );
}
