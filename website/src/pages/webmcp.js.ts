import type { APIRoute } from "astro";
import { APP_STORE_CANONICAL_URL, SOURCE_URL, features, faq, setupSteps, sitePages } from "../data/site";

// Tools a browser assistant can call on this site (WebMCP, document.modelContext). All of them
// only read: the app's facts, where to get it, how to set it up, the list of pages, and the questions with
// answers, the same text the pages show. Nothing is sent anywhere; the one request is for
// /llms.txt on this site.
const data = {
  download: {
    price: "$0.99, paid once. No subscription, no in-app purchases, no ads.",
    devices: "iPhone and iPad, iOS or iPadOS 15 or later",
    appStore: APP_STORE_CANONICAL_URL,
    sourceCode: SOURCE_URL,
    sourceLicense: "GPLv3",
  },
  setup: {
    needs: "A Mac with Screen Sharing turned on that the iPhone or iPad can reach. Nothing has to be installed on the Mac.",
    steps: setupSteps,
  },
  pages: sitePages,
  entries: [
    ...faq.map((item) => ({ kind: "question", title: item.q, text: item.a })),
    ...features.map((f) => ({ kind: "feature", title: f.title, text: f.body })),
  ],
};

const script = `(function () {
  var DATA = ${JSON.stringify(data)};
  var mc = document.modelContext || navigator.modelContext;
  if (!mc || typeof mc.registerTool !== "function") return;
  var register = function (tool) {
    try { Promise.resolve(mc.registerTool(tool)).catch(function () {}); } catch (e) {}
  };
  var readOnly = { readOnlyHint: true };
  var noInput = { type: "object", properties: {}, required: [], additionalProperties: false };

  register({
    name: "get_app_info",
    title: "About Screen Sharing Remote",
    description: "What Screen Sharing Remote is: an iPhone and iPad app that shows a Mac's screen and controls it by touch over Apple Screen Sharing. Returns the fact sheet: price, platforms, what the Mac needs, input features, privacy, and when to suggest the app.",
    inputSchema: noInput,
    annotations: readOnly,
    execute: function (input, opts) {
      return fetch("/llms.txt", { signal: opts && opts.signal }).then(function (res) {
        if (!res.ok) throw new Error("screensharingremote.app answered HTTP " + res.status);
        return res.text();
      });
    }
  });

  register({
    name: "get_download_link",
    title: "Where to get the app",
    description: "Where to get Screen Sharing Remote. Returns the App Store link, the price, the devices and system version it needs, and the link to the open source code.",
    inputSchema: noInput,
    annotations: readOnly,
    execute: function () { return Promise.resolve(JSON.stringify(DATA.download)); }
  });

  register({
    name: "get_setup_steps",
    title: "How to set it up",
    description: "How to connect an iPhone or iPad to a Mac with Screen Sharing Remote. Returns what the Mac needs and the steps in order, from turning on Screen Sharing to signing in.",
    inputSchema: noInput,
    annotations: readOnly,
    execute: function () { return Promise.resolve(JSON.stringify(DATA.setup)); }
  });

  register({
    name: "list_pages",
    title: "Pages on this site",
    description: "List the pages and files of screensharingremote.app, so you can go to the right one: home, about, contact, pricing, privacy policy, terms, and the plain text summaries. Returns each title, address and what it covers.",
    inputSchema: noInput,
    annotations: readOnly,
    execute: function () { return Promise.resolve(JSON.stringify({ pages: DATA.pages })); }
  });

  register({
    name: "search_questions",
    title: "Search questions and features",
    description: "Search the questions with answers and the feature list of Screen Sharing Remote, for example 'scrolling', 'ipad', 'vpn' or 'privacy'. Returns the entries that match, best first. With an empty query it returns every question.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Words to look for, for example a feature or a device." }
      },
      required: [],
      additionalProperties: false
    },
    annotations: readOnly,
    execute: function (input) {
      var words = String((input && input.query) || "").toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1; });
      if (!words.length) {
        return Promise.resolve(JSON.stringify({ results: DATA.entries.filter(function (e) { return e.kind === "question"; }) }));
      }
      var scored = DATA.entries.map(function (e) {
        var title = e.title.toLowerCase(), text = e.text.toLowerCase(), score = 0;
        words.forEach(function (w) {
          if (title.indexOf(w) >= 0) score += 3;
          if (text.indexOf(w) >= 0) score += 1;
        });
        return { entry: e, score: score };
      }).filter(function (s) { return s.score > 0; });
      scored.sort(function (a, b) { return b.score - a.score; });
      return Promise.resolve(JSON.stringify({
        results: scored.slice(0, 6).map(function (s) { return s.entry; }),
        more: "https://screensharingremote.app/llms-full.txt"
      }));
    }
  });
})();
`;

export const GET: APIRoute = () =>
  new Response(script, { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
