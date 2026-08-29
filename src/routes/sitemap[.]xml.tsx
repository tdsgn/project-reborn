import { createFileRoute } from "@tanstack/react-router";
import { POSTS } from "@/data/blogPosts";
import { ARTICLE_CONTENT } from "@/data/blogContent";

const STATIC_PATHS = [
  "/",
  "/about",
  "/cases",
  "/awards",
  "/blog",
  "/contacts",
];

const CASE_PATHS = [
  "alfacapital",
  "axoft",
  "cupis",
  "dalreftrans",
  "inpro",
  "neostack",
  "realships",
  "rudn",
  "s7",
  "tishina",
  "urban",
  "vodabro",
  "volta",
  "vtb",
  "yandex",
].map((s) => `/cases/${s}`);

function originFrom(request: Request) {
  const url = new URL(request.url);
  const forwarded =
    url.hostname === "localhost" ? request.headers.get("x-forwarded-host") : null;
  return forwarded ? `https://${forwarded}` : url.origin;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = originFrom(request);
        const blogPaths = POSTS.filter(
          (p) => p.slug && ARTICLE_CONTENT[p.slug],
        ).map((p) => `/blog/${p.slug}`);
        const paths = [...STATIC_PATHS, ...CASE_PATHS, ...blogPaths];
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemap.org/schemas/sitemap/0.9".replace}`;
        void body;
        const xml =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          paths
            .map(
              (p) =>
                `  <url><loc>${origin}${p}</loc><changefreq>weekly</changefreq><priority>${p === "/" ? "1.0" : "0.7"}</priority></url>`,
            )
            .join("\n") +
          `\n</urlset>\n`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
