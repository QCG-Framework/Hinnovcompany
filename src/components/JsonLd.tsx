import {
  SITE_ADDRESS,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_URL
} from "@/lib/site";

export default function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    legalName: "H INNOV LLC",
    url: SITE_URL,
    email: SITE_EMAIL,
    description: SITE_DESCRIPTION,
    foundingLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressCountry: "US",
        addressRegion: "DE",
        addressLocality: SITE_ADDRESS.locality,
        postalCode: SITE_ADDRESS.postalCode,
        streetAddress: SITE_ADDRESS.street
      }
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: SITE_ADDRESS.country,
      addressRegion: SITE_ADDRESS.region,
      addressLocality: SITE_ADDRESS.locality,
      postalCode: SITE_ADDRESS.postalCode,
      streetAddress: SITE_ADDRESS.street
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "investor relations",
        email: SITE_EMAIL,
        availableLanguage: ["English", "French"]
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE_EMAIL,
        availableLanguage: ["English", "French"]
      }
    ],
    brand: {
      "@type": "Brand",
      name: "FLORN",
      url: "https://florn.ai/"
    },
    sameAs: ["https://florn.ai/"]
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: ["en", "fr"],
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL
    }
  };

  const software = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": "https://florn.ai/#app",
    name: "FLORN",
    alternateName: "FLORN AI",
    applicationCategory: "ScienceApplication",
    operatingSystem: "Web",
    url: "https://florn.ai/",
    sameAs: [
      "https://www.linkedin.com/company/florn/",
      "https://github.com/FLORN-AI",
      "https://www.youtube.com/@FLORN-AI",
      "https://www.wikidata.org/wiki/Q142397705"
    ],
    description:
      "FLORN checks whether your data support a hypothesis. An independent judge answers CERTIFIED, REJECTED or ABSTAIN, and FLORN can check a PDF report’s figures against its source data.",
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(software) }}
      />
    </>
  );
}
