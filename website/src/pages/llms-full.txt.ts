import type { APIRoute } from "astro";
import summary from "../../public/llms.txt?raw";
import { features, faq } from "../data/site";

// Everything an AI assistant needs in one file: the short summary from /llms.txt, then the
// features and the questions with answers exactly as the homepage shows them.
export const GET: APIRoute = () => {
  const featureLines = features.map((f) => `- ${f.title}: ${f.body}`).join("\n");
  const questions = faq.map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n");
  const text = `${summary.trimEnd()}\n\n## Features\n\n${featureLines}\n\n## Questions\n\n${questions}\n`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
