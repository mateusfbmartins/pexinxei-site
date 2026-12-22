import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Hospedagem na Cloudflare (Workers) pelo OpenNext.
 *
 * O site só serve as páginas geradas no build (cache nos próprios arquivos estáticos, sem custo). Por isso, quando
 * os Termos ou a Política mudarem na API, é preciso publicar o site de novo para o texto novo aparecer.
 * Para atualizar sozinho a cada hora, troque para o cache no R2: r2IncrementalCache em
 * "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache" e o bucket NEXT_INC_CACHE_R2_BUCKET
 * no wrangler.jsonc (https://opennext.js.org/cloudflare/caching).
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
