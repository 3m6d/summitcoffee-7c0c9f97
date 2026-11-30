import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { PAGES, NOT_FOUND_SEO, type PageSeo } from "./src/config/seo";
import { SITE } from "./src/config/site";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Replace the generic <head> tags in the built index.html with page-specific ones. */
const renderPage = (template: string, page: PageSeo) => {
  const url = `${SITE.url}${page.path === "/" ? "/" : page.path}`;
  const t = escapeHtml(page.title);
  const d = escapeHtml(page.description);
  const jsonLd = (page.jsonLd ?? [])
    .map((b) => `<script type="application/ld+json" data-seo="jsonld">${JSON.stringify(b).replace(/</g, "\\u003c")}</script>`)
    .join("\n    ");
  const html = page.path === NOT_FOUND_SEO.path
    ? template.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, "").replace(/\s*<meta property="og:url" content="[^"]*" \/>/, "")
    : template;
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta name="robots" content=")[^"]*(")/, `$1${page.noindex ? "noindex, nofollow" : "index, follow"}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${d}$2`)
    .replace("<!--seo:jsonld-->", jsonLd)
    .replace(
      /<noscript id="seo-summary">[\s\S]*?<\/noscript>/,
      `<noscript id="seo-summary"><h1>${t}</h1><p>${escapeHtml(page.summary)}</p></noscript>`,
    );
};

/**
 * After the build: write one static HTML file per route into dist/_pages/
 * (served by .htaccess), plus sitemap.xml and robots.txt.
 */
const prerenderSeo = (): Plugin => ({
  name: "summit-prerender-seo",
  apply: "build",
  closeBundle() {
    const dist = path.resolve(__dirname, "dist");
    const indexPath = path.join(dist, "index.html");
    if (!fs.existsSync(indexPath)) return;
    const template = fs.readFileSync(indexPath, "utf8");

    // Never ship a local backend config: uploading it could overwrite the live one.
    fs.rmSync(path.join(dist, "api", "config.php"), { force: true });

    for (const page of PAGES) {
      const html = renderPage(template, page);
      if (page.path === "/") {
        fs.writeFileSync(indexPath, html);
      } else {
        const file = path.join(dist, "_pages", `${page.path.slice(1)}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
      }
    }
    fs.writeFileSync(path.join(dist, "404.html"), renderPage(template, NOT_FOUND_SEO));

    const today = new Date().toISOString().slice(0, 10);
    const urls = PAGES.filter((p) => !p.noindex)
      .map(
        (p) =>
          `  <url>\n    <loc>${SITE.url}${p.path === "/" ? "/" : p.path}</loc>\n    <lastmod>${today}</lastmod>\n` +
          `    <changefreq>${p.changefreq ?? "monthly"}</changefreq>\n    <priority>${(p.priority ?? 0.5).toFixed(1)}</priority>\n  </url>`,
      )
      .join("\n");
    fs.writeFileSync(
      path.join(dist, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    );
    fs.writeFileSync(
      path.join(dist, "robots.txt"),
      `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /_pages/\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
    );
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
    // Local development: run `npm run dev:api` (PHP built-in server) alongside `npm run dev`.
    proxy: {
      "/api": "http://127.0.0.1:8000",
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), prerenderSeo()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
