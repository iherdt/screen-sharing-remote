import type { APIRoute } from "astro";
import { APP_STORE_CANONICAL_URL, SOURCE_URL, features, faq } from "../data/site";

// The homepage as markdown, for readers that prefer it to HTML. Built from the same data file
// as the homepage, so the two cannot drift apart.
export const GET: APIRoute = () => {
  const featureBlocks = features.map((f) => `### ${f.title}\n\n${f.body}`).join("\n\n");
  const questions = faq.map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n");
  const text = `# Screen Sharing Remote

Your Mac, on your iPhone, under your finger.

An iPhone client for Apple Screen Sharing built around one feeling: touch that lands. See your Mac's screen and drive it from the touchscreen.

$0.99 on the App Store. Open source under GPLv3.

- [Download on the App Store](${APP_STORE_CANONICAL_URL})
- [Read the source](${SOURCE_URL})

## Remote control that feels native

Remote desktops usually feel mushy under a finger. Screen Sharing Remote exists to fix exactly that.

${featureBlocks}

## Questions

${questions}

## More

- [About](https://screensharingremote.app/about/)
- [Contact](https://screensharingremote.app/contact/)
- [Privacy policy](https://screensharingremote.app/privacy/)
- [Terms of use](https://screensharingremote.app/terms/)
- [Summary for AI assistants](https://screensharingremote.app/llms.txt)

Screen Sharing Remote is an independent app and is not affiliated with or endorsed by Apple Inc.
`;
  return new Response(text, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
