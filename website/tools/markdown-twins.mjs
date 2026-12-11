// Writes a Markdown version of every page next to it when the site is built: /about/ gets
// /about.md, a guide gets /guides/<name>.md. The text is the page's own <main>, so the two
// cannot drift apart. The homepage has its own Markdown at /index.md (src/pages/index.md.ts).
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const SITE = "https://screensharingremote.app";
const SKIP = new Set(["/", "/404/"]);

const entities = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&apos;": "'", "&nbsp;": " ", "&middot;": "·", "&copy;": "©" };
const decode = (s) =>
  s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&[a-z#0-9]+;/gi, (m) => entities[m] ?? m);
const plain = (s) => s.replace(/<[^>]+>/g, "").trim();
const absolute = (href) => (/^(https?:|mailto:|#)/.test(href) ? href : new URL(href, SITE).href);
const attr = (tag, name) => (tag.match(new RegExp(`\\b${name}="([^"]*)"`)) || [])[1] ?? "";

/** The Markdown of one page's <main>. Pages here use headings, paragraphs, lists, links,
 *  emphasis, definition lists and images, nothing else. */
export function toMarkdown(html) {
  const main = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/) || [])[1];
  if (!main) return null;
  let s = main.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "");
  s = s.replace(/\s+/g, " ");
  s = s.replace(/<img\b[^>]*>/g, (tag) => `![${attr(tag, "alt")}](${absolute(attr(tag, "src"))})`);
  s = s.replace(/<a\b[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, text) => `[${plain(text)}](${absolute(href)})`);
  s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/g, (_, _t, text) => `**${text.trim()}**`);
  s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/g, (_, _t, text) => `*${text.trim()}*`);
  s = s.replace(/<br\s*\/?>/g, "\n");
  s = s.replace(/<ol\b[^>]*>([\s\S]*?)<\/ol>/g, (_, inner) => {
    let n = 0;
    return "\n\n" + inner.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/g, (_m, text) => `${++n}. ${text.trim()}\n`) + "\n";
  });
  s = s.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/g, (_, text) => `- ${text.trim()}\n`);
  s = s.replace(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/g, (_, term, text) => `- **${plain(term)}**: ${text.trim()}\n`);
  s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g, (_, level, text) => `\n\n${"#".repeat(Number(level))} ${plain(text)}\n\n`);
  s = s.replace(/<\/?(p|div|ul|nav|section|dl|figure|header|footer)\b[^>]*>/g, "\n\n").replace(/<[^>]+>/g, "");
  s = decode(s).split("\n").map((line) => line.trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
  // A Markdown page starts with its title: whatever stood above the first heading (a way back
  // to the homepage) moves to the end.
  const title = s.search(/^# /m);
  if (title > 0) s = `${s.slice(title).trim()}\n\n${s.slice(0, title).trim()}`;
  return s + "\n";
}

/** Where the Markdown version of a page lives: "/about/" -> "/about.md", "/" -> "/index.md". */
export const markdownPath = (pathname) => (pathname === "/" ? "/index.md" : pathname.replace(/\/$/, "") + ".md");

export default function markdownTwins() {
  return {
    name: "markdown-twins",
    hooks: {
      "astro:build:done": async ({ dir, pages, logger }) => {
        const out = fileURLToPath(dir);
        let count = 0;
        for (const page of pages) {
          const pathname = "/" + page.pathname;
          if (SKIP.has(pathname) || !pathname.endsWith("/")) continue;
          const html = await readFile(path.join(out, pathname, "index.html"), "utf8");
          const markdown = toMarkdown(html);
          if (!markdown) continue;
          await writeFile(path.join(out, markdownPath(pathname)), markdown);
          count += 1;
        }
        logger.info(`${count} Markdown pages written`);
      },
    },
  };
}
