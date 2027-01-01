// How Cloudflare serves the built site. `pnpm site:deploy` uploads it; the headers are in the _headers file the build writes.
export default {
  worker: {
    name: "taso-ui",
    compatibilityDate: "2026-12-30",
    assets: { htmlHandling: "drop-trailing-slash", notFoundHandling: "404-page" },
    domains: ["taso-ui.com"],
    workersDev: false,
  },
};
