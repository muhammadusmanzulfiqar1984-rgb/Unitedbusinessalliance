import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * OpenNext on Cloudflare Workers.
 * Pages that read the database render on each request; the other pages are
 * pre-built at deploy time and served from static assets, so no R2 bucket or
 * Durable Object is needed.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
