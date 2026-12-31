import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import type { ReactNode } from "react";
import { company, site, socials, umami, whatsappUrl } from "@/lib/site";
import { CurrentYear } from "./current-year";
import { Icon } from "./icons";
import { HomeLink } from "./home-link";
import { MainNav } from "./main-nav";
import { Reveal } from "./reveal";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Pexinxei | Compare preços de supermercado", template: "%s | Pexinxei" },
  description: site.description,
  applicationName: site.name,
  // Cada página aponta para o próprio endereço em https, mesmo quando é aberta por http.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: "Pexinxei | Compare preços de supermercado",
    description: site.description,
    images: [{ url: "/logo.png", width: 1080, height: 1080, alt: "Pexinxei" }],
  },
  twitter: { card: "summary" },
};

/** Nome do site nos resultados do Google (https://developers.google.com/search/docs/appearance/site-names). */
const websiteJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  alternateName: new URL(site.url).hostname,
  url: `${site.url}/`,
}).replace(/</g, "\\u003c");

export const viewport: Viewport = { themeColor: "#FF1D45" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: websiteJsonLd }} />
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <header className="site-header">
          <div className="wrap header-row">
            <HomeLink className="brand" aria-label="Pexinxei, página inicial">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="" width={40} height={40} />
              <span>Pexinxei</span>
            </HomeLink>
            <MainNav />
          </div>
        </header>
        <main id="conteudo">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div>
              <p><HomeLink className="footer-brand" aria-label="Pexinxei, voltar ao topo da página inicial">Pexinxei</HomeLink></p>
              <p>Comparação de preços de supermercado feita pela comunidade.</p>
            </div>
            <nav aria-label="Rodapé">
              <p className="footer-title">Pexinxei</p>
              <Link href="/#como-funciona">Como funciona</Link>
              <Link href="/mercados">Para mercados</Link>
              {site.marketPortalUrl && <a href={site.marketPortalUrl}>Portal do Mercado</a>}
            </nav>
            <nav aria-label="Documentos">
              <p className="footer-title">Documentos</p>
              <Link href="/termos">Termos de Uso</Link>
              <Link href="/privacidade">Política de Privacidade</Link>
              <Link href="/transparencia">Como funcionam os preços e a nota</Link>
              <Link href="/denunciar">Denunciar conteúdo</Link>
              <Link href="/excluir-conta">Excluir conta</Link>
            </nav>
            <div>
              <p className="footer-title">Fale com a gente</p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp {site.whatsapp}</a>
              <ul className="socials" aria-label="Redes sociais">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`Pexinxei no ${social.label}`} title={social.label}>
                      <Icon name={social.icon} size={19} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="wrap footer-note">
            © <CurrentYear builtYear={new Date().getFullYear()} /> Pexinxei
            {company.name && <>. {[company.name, company.cnpj && `CNPJ ${company.cnpj}`, company.address].filter(Boolean).join(", ")}</>}
          </p>
        </footer>
        <Reveal />
        {umami.websiteId && (
          // Contagem de visitas sem cookies (ver Política de Privacidade, seção 5).
          <Script src={umami.scriptUrl} strategy="afterInteractive" data-website-id={umami.websiteId}
            data-host-url={umami.hostUrl} data-do-not-track="true" />
        )}
      </body>
    </html>
  );
}
