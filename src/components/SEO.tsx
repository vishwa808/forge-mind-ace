import { useEffect } from "react";
import { site } from "@/lib/site";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
}

export const SEO = ({
  title,
  description = "A Square Innovations delivers indestructible enterprise IT architecture and elite tech talent training in Chennai, Tamil Nadu, India. Government of India Recognized MSME.",
  image = "/new-asi.png",
  path = "",
}: SEOProps) => {
  const pageTitle = title ? `${title} | A Square Innovations` : `A Square Innovations — Forge the Mind. Rule the Machine.`;

  useEffect(() => {
    document.title = pageTitle;
    const canonicalUrl = `${window.location.origin}${path}`;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(`meta[${attr}=\"${name}\"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("og:title", pageTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:image", image, true);
    setMeta("og:url", canonicalUrl, true);
    setMeta("twitter:title", pageTitle);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);

    let link = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonicalUrl);
  }, [pageTitle, description, image, path]);

  return null;
};