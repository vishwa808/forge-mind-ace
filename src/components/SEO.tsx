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

const DEFAULT_TITLE = "A² Innovations | A Square Innovations – IT Services & Tech Training";
const DEFAULT_DESCRIPTION =
  "A² Innovations (A Square Innovations), Chennai, India — IT services, software solutions and technology training. Forge the Mind. Rule the Machine.";
const DEFAULT_IMAGE = "/asi-approved-logo.png";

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
  const pageTitle = title ? `${title} | A² Innovations` : DEFAULT_TITLE;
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

    setMeta("robots", `${noIndex ? "noindex" : "index"}, ${noFollow ? "nofollow" : "follow"}`);
    setMeta("description", description);
    setMeta("author", site.legalName);
    setMeta("og:title", pageTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:image", absoluteImageUrl, true);
    setMeta("og:url", canonicalUrl, true);
    setMeta("og:type", type, true);
    setMeta("og:site_name", site.name, true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", pageTitle);
    setMeta("twitter:description", description);
    setMeta("twitter:image", absoluteImageUrl);
    setMeta("twitter:url", canonicalUrl);

    let link = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonicalUrl);

    document.querySelectorAll('script[type="application/ld+json"][data-seo="true"]').forEach((script) => script.remove());

    const pageStructuredData = [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description,
        isPartOf: { "@id": `${site.domain}/#website` },
        about: { "@id": `${site.domain}/#organization` },
        publisher: { "@id": `${site.domain}/#organization` },
        inLanguage: "en-IN",
      },
      ...(structuredData
        ? Array.isArray(structuredData)
          ? structuredData
          : [structuredData]
        : []),
    ];

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo", "true");
    script.textContent = JSON.stringify(pageStructuredData);
    document.head.appendChild(script);
  }, [pageTitle, description, image, path, type, structuredData, noIndex, noFollow, canonicalUrl, absoluteImageUrl]);

  return null;
};
