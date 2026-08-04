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
    sameAs: ["https://www.florn.dev"]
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
    name: "Florn",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://www.florn.dev",
    description:
      "Public interface of H INNOV LLC’s deterministic certification engine for evidence-gated, reproducible judgments.",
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
