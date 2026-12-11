// @ts-check
import { defineConfig } from "astro/config";
import markdownTwins from "./tools/markdown-twins.mjs";

export default defineConfig({
  site: "https://screensharingremote.app",
  output: "static",
  integrations: [markdownTwins()],
});
