import type { NextConfig } from "next";
import { umami } from "./src/lib/site";

const dev = process.env.NODE_ENV !== "production";
// Um ID do Umami digitado errado não dá erro nenhum: o Umami só recusa as visitas (400). Melhor parar o build.
if (umami.websiteId && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(umami.websiteId)) {
  throw new Error(`UMAMI_WEBSITE_ID inválido ("${umami.websiteId}"): copie o Website ID completo do painel do Umami.`);
}
// Com o Umami ligado, a CSP libera o script dele e o endereço que recebe as visitas.
const analyticsScript = umami.websiteId ? ` ${umami.scriptOrigin}` : "";
const analyticsSend = umami.websiteId ? ` ${umami.sendOrigin}` : "";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}${analyticsScript}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}${analyticsSend}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Cabeçalhos de segurança em todas as respostas do site.
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: csp },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ...(dev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]),
      ],
    }];
  },
};

export default nextConfig;
