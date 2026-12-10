// Cloudflare Pages Function. It runs only for paths that are not real files or pages (see
// website/public/_routes.json), so the site's pages never depend on it.
//
// A reader that asks for markdown (Accept: text/markdown) and hits a missing page gets a
// markdown "not found" body with the 404 status. Everyone else gets the normal 404 page.
const NOT_FOUND = `# Page not found

There is nothing at this address on screensharingremote.app.

- [Home](https://screensharingremote.app/)
- [Homepage as markdown](https://screensharingremote.app/index.md)
- [Summary for AI assistants](https://screensharingremote.app/llms.txt)
- [Sitemap](https://screensharingremote.app/sitemap.xml)
`;

export async function onRequest(context) {
  const response = await context.next();
  if (response.status !== 404) return response;
  const accept = context.request.headers.get("Accept") || "";
  if (!/\btext\/markdown\b/i.test(accept)) return response;
  return new Response(NOT_FOUND, {
    status: 404,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Vary": "Accept",
      "X-Robots-Tag": "noindex",
    },
  });
}
