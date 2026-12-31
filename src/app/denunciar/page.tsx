import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Denunciar conteúdo",
  description: "Como avisar o Pexinxei sobre conteúdo ilícito ou publicidade enganosa. Não é preciso ter conta.",
};

const subject = "Denúncia de conteúdo ilícito";
const body = [
  "Qual é o conteúdo (oferta, story, foto, destaque patrocinado):",
  "Mercado e produto em que aparece:",
  "Data e hora em que você viu:",
  "Por que o conteúdo é ilícito ou enganoso:",
  "Seu nome completo:",
  "",
  "Se puder, anexe uma captura da tela.",
].join("\r\n");
const link = `mailto:${site.reportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Canal aberto de notificação (Decreto nº 12.975/2026). As regras estão nos Termos, em "Conteúdo ilícito". */
export default function ReportPage() {
  return (
    <article className="wrap legal">
      <h1>Denunciar conteúdo</h1>
      <p className="legal-meta">Qualquer pessoa pode denunciar, com ou sem conta no Pexinxei.</p>
      <p>
        Use este canal para avisar sobre conteúdo criminoso ou ilícito, publicidade enganosa ou uso da sua imagem ou marca
        sem autorização, em ofertas, stories, fotos ou destaques patrocinados.
      </p>
      <p><a className="button" href={link}>Denunciar por e-mail</a></p>
      <p>
        Se o botão não abrir o seu e-mail, escreva para {site.reportEmail} ou {site.reportEmailEnglish} com o assunto
        &quot;{subject}&quot;.
      </p>

      <h2>O que informar</h2>
      <ul>
        <li>Qual é o conteúdo e em qual mercado e produto ele aparece. Uma captura da tela ajuda.</li>
        <li>Por que ele é ilícito ou enganoso.</li>
        <li>O seu nome completo e um e-mail para resposta.</li>
      </ul>
      <p>Sem essas informações, podemos não conseguir encontrar ou analisar o conteúdo.</p>

      <h2>O que acontece depois</h2>
      <ol>
        <li>Confirmamos por e-mail que recebemos a denúncia.</li>
        <li>A nossa equipe analisa o conteúdo e o tira do ar se ele for ilícito ou descumprir os Termos.</li>
        <li>Você recebe a decisão e o motivo. Se não concordar, responda ao mesmo e-mail para pedir uma nova análise.</li>
      </ol>

      <h2>Preço diferente na loja?</h2>
      <p>
        Se a oferta não foi cumprida, o caminho mais rápido é o aplicativo: abra a oferta e toque em denunciar. O mercado
        recebe o aviso e responde. É preciso ter uma conta.
      </p>
      <p>
        As regras completas estão nos <Link href="/termos">Termos de Uso</Link>. Usamos os seus dados só para tratar a
        denúncia, como explica a <Link href="/privacidade">Política de Privacidade</Link>.
      </p>
    </article>
  );
}
