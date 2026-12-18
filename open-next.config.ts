import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Hospedagem na Cloudflare (Workers) pelo OpenNext.
 *
 * Por enquanto o site só serve as páginas geradas no build (cache nos próprios arquivos estáticos, sem custo).
 * Quando a API estiver publicada (PEXINXEI_API_URL), troque para o cache no R2, para os Termos e a Política
 * se atualizarem a cada hora: r2IncrementalCache em "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache"
 * e o bucket NEXT_INC_CACHE_R2_BUCKET no wrangler.jsonc (https://opennext.js.org/cloudflare/caching).
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
