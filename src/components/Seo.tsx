import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPageSeo, OG_IMAGE, type PageSeo } from "@/config/seo";
import { SITE } from "@/config/site";

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
};

/**
 * Keeps <head> in sync with the current page during client-side navigation.
 * The same values are baked into the static HTML at build time.
 * Pass `override` for pages whose route is unknown (e.g. 404).
 */
const Seo = ({ override }: { override?: PageSeo }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = override ?? getPageSeo(pathname);
    const url = `${SITE.url}${page.path === "/404" ? pathname : page.path}`;
    document.title = page.title;
    setMeta("name", "description", page.description);
    setMeta("name", "robots", page.noindex ? "noindex, nofollow" : "index, follow");
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", OG_IMAGE);
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", page.description);
    setMeta("name", "twitter:image", OG_IMAGE);
    if (page.noindex) {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    } else {
      setCanonical(url);
    }

    document.head.querySelectorAll('script[data-seo="jsonld"]').forEach((s) => s.remove());
    for (const block of page.jsonLd ?? []) {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.dataset.seo = "jsonld";
      s.textContent = JSON.stringify(block);
      document.head.appendChild(s);
    }
  }, [pathname, override]);

  return null;
};

export default Seo;
