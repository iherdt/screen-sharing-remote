import type { APIRoute } from "astro";

// Every page of the site, read from the pages folder, so a new page is listed without a second edit.
const paths = Object.keys(import.meta.glob("./**/*.astro"))
  .map((file) => file.replace(/^\.\//, "/").replace(/\.astro$/, "/").replace(/\/index\/$/, "/"))
  .filter((path) => path !== "/404/")
  .sort();

export const GET: APIRoute = ({ site }) => {
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
