import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Como funcionam os preços e a nota",
  description: "De onde vêm os preços do Pexinxei, como a nota dos mercados é calculada e o que um plano pago muda.",
};

/** Os números da nota são os de MarketReputation, na API: se mudarem lá, mude aqui também. */
export default function TransparencyPage() {
  return (
    <article className="wrap legal">
      <h1>Como funcionam os preços e a nota</h1>
      <p className="legal-meta">O que decide a ordem dos preços, a nota dos mercados e o que é pago no Pexinxei.</p>

      <h2>De onde vêm os preços</h2>
      <ul>
        <li>Dos cupons fiscais que as pessoas enviam. Ninguém vê quem enviou.</li>
        <li>Dos próprios mercados, que atualizam preços e publicam ofertas pelo Portal do Mercado.</li>
      </ul>
      <p>
        Um mercado pode aparecer no Pexinxei sem ser parceiro, porque os clientes dele enviam cupons. Os preços são uma
        referência e podem estar desatualizados. O que vale é o preço na loja, na hora da compra.
      </p>

      <h2>O que um plano pago muda</h2>
      <p>O mercado paga por ferramentas no Portal do Mercado, como ofertas, stories, relatórios e destaques.</p>
      <p>Pagar não muda:</p>
      <ul>
        <li>a ordem por preço nem o mercado mais barato da sua lista;</li>
        <li>os preços que vieram dos cupons;</li>
        <li>a nota do mercado;</li>
        <li>a análise das denúncias.</li>
      </ul>

      <h2>Destaques patrocinados</h2>
      <p>
        Todo destaque pago tem a etiqueta &quot;Patrocinado&quot;. Ele pode aparecer no topo da lista de mercados, na busca
        de produtos ou como sugestão na divisão do carrinho. A sugestão do carrinho só aparece quando incluir o mercado
        deixaria a sua lista mais barata.
      </p>
      <p>
        A nossa equipe analisa cada destaque antes de ele aparecer. Ele não usa o seu perfil nem o seu histórico de
        compras. A distância até o mercado é calculada no seu aparelho.
      </p>

      <h2>Como a nota do mercado é calculada</h2>
      <p>A nota vai de 1 a 5 e é automática. Ela usa os últimos 180 dias:</p>
      <ul>
        <li>Preço cumprido, 50%: comparamos as ofertas com o que os clientes pagaram nos cupons.</li>
        <li>Estrelas dos clientes, 35%: só avalia quem enviou um cupom de compra recente naquele mercado.</li>
        <li>Resposta às denúncias, 15%: o mercado tem 2 dias úteis para responder.</li>
      </ul>
      <p>
        A nota só aparece com pelo menos 10 registros, entre avaliações e ofertas conferidas, de 5 clientes diferentes.
        Quando faltam dados numa das partes, o peso dela vai para as outras. A equipe do mercado não pode avaliar a
        própria loja.
      </p>

      <h2>Seu mercado aparece aqui e algo está errado?</h2>
      <p>
        Escreva para <a href={`mailto:${site.email}?subject=${encodeURIComponent("Correção de dados do mercado")}`}>{site.email}</a> com
        o nome e o CNPJ do mercado e o que precisa ser corrigido. Vale também para quem não é parceiro.
      </p>
      <p>Para avisar sobre conteúdo ilícito, veja <Link href="/denunciar">como denunciar</Link>.</p>
    </article>
  );
}
