import { useEffect } from "react";
import { site } from "@/lib/site";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
  type?: "website" | "article";
  structuredData?: object | object[];
  noIndex?: boolean;
  noFollow?: boolean;
}

const DEFAULT_DESCRIPTION =
  "A² Innovations delivers indestructible enterprise IT architecture and elite tech talent training in Chennai, Tamil Nadu, India. Government of India Recognized MSME.";

const DEFAULT_IMAGE = "/new-asi.png";

export const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  path = "/",
  type = "website",
  structuredData,
  noIndex = false,
  noFollow = false,
}: SEOProps) => {
  const pageTitle = title
    ? `${title} | A² Innovations`
    : "A² Innovations | Technology, Training & Innovation in Tamil Nadu";

  const canonicalUrl = `${site.domain}${path}`;
  const absoluteImageUrl = image.startsWith("http") ? image : `${site.domain}${image}`;

  useEffect(() => {
    document.title = pageTitle;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // Robots meta
    const robotsParts: string[] = [];
    if (noIndex) robotsParts.push("noindex");
    if (noFollow) robotsParts.push("nofollow");
    if (robotsParts.length > 0) {
      setMeta("robots", robotsParts.join(", "));
    }

    // Basic meta tags
    setMeta("description", description);
    setMeta("author", site.legalName);

    // Open Graph
    setMeta("og:title", pageTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:image", absoluteImageUrl, true);
    setMeta("og:url", canonicalUrl, true);
    setMeta("og:type", type, true);
    setMeta("og:site_name", site.name, true);

    // Twitter
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", pageTitle);
    setMeta("twitter:description", description);
    setMeta("twitter:image", absoluteImageUrl);
    setMeta("twitter:url", canonicalUrl);

    // Canonical URL
    let link = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonicalUrl);

    // Structured Data — remove previous SEO-managed scripts, then inject fresh
    const existingScripts = document.querySelectorAll('script[type="application/ld+json"][data-seo="true"]');
    existingScripts.forEach((s) => s.remove());

    const baseStructuredData = [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: site.name,
        alternateName: site.alternateName,
        legalName: site.legalName,
        url: site.domain,
        logo: `${site.domain}/new-asi.png`,
        image: `${site.domain}/new-asi.png`,
        description: DEFAULT_DESCRIPTION,
        email: site.contact.canonicalEmail,
        telephone: site.contact.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
        identifier: {
          "@type": "PropertyValue",
          propertyID: "UDYAM Registration Number",
          value: "UDYAM-TN-18-0100597",
        },
        sameAs: [
          site.social.linkedin,
          site.social.instagram,
          site.social.x,
        ].filter(Boolean),
        foundingDate: String(site.established),
        founder: {
          "@type": "Person",
          name: site.founder.name,
          jobTitle: site.founder.title,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: site.name,
        alternateName: site.alternateName,
        url: site.domain,
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${site.domain}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description: description,
        isPartOf: { "@id": `${site.domain}#website` },
        about: { "@id": `${site.domain}#organization` },
        publisher: { "@id": `${site.domain}#organization` },
        inLanguage: "en-IN",
      },
    ];

    const allStructuredData = [
      ...baseStructuredData,
      ...(structuredData
        ? Array.isArray(structuredData)
          ? structuredData
          : [structuredData]
        : []),
    ];

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo", "true");
    script.textContent = JSON.stringify(allStructuredData);
    document.head.appendChild(script);
  }, [
    pageTitle,
    description,
    image,
    path,
    type,
    structuredData,
    noIndex,
    noFollow,
    canonicalUrl,
    absoluteImageUrl,
  ]);

  return null;
};
