import Link from "next/link";
import { FeatureCards, type FeatureCard } from "./feature-cards";
import { PhoneDemo } from "./phone-demo";
import { Receipt } from "./receipt";
import { StoreButtons } from "./store-buttons";
import { site } from "@/lib/site";

const steps = [
  {
    title: "Monte sua lista",
    text: "Coloque no carrinho o que você costuma comprar e escolha em quais mercados aceita fazer essa compra.",
  },
  {
    title: "Veja onde sai mais barato",
    text: "O Pexinxei compara os preços de cada produto e divide a lista entre os mercados, mostrando quanto você economiza.",
  },
  {
    title: "Envie seu cupom",
    text: "Depois da compra, leia o QR Code da nota fiscal. Os preços entram na comparação e ajudam quem compra perto de você.",
  },
];

const features: FeatureCard[] = [
  { icon: "receipt", title: "Preço de compra de verdade", text: "Os preços vêm das notas fiscais da comunidade e dos mercados.", example: "Arroz 5 kg pago a R$ 24,90 ontem no Mercado A." },
  { icon: "split", title: "Carrinho dividido", text: "O app mostra o que comprar em cada mercado para gastar menos.", example: "Carnes no Mercado A, limpeza no B: R$ 38 a menos." },
  { icon: "megaphone", title: "Ofertas dos mercados", text: "Siga os mercados perto de você e veja as ofertas num só lugar.", example: "Café 500 g por R$ 15,99 até domingo." },
  { icon: "gauge", title: "Pexinxômetro", text: "A comunidade vota se a oferta é pexinxa ou se tá caro.", example: "Nota 86: Ótima pexinxa." },
  { icon: "chart", title: "Histórico de preços", text: "Veja quanto o produto já custou e saiba se hoje está barato.", example: "Leite: R$ 4,79 hoje, R$ 5,29 no mês passado." },
  { icon: "wallet", title: "Seus gastos", text: "Os cupons que você envia viram o histórico das suas compras.", example: "Quanto você gastou no mercado este mês." },
];

const questions = [
  {
    q: "O Pexinxei é gratuito?",
    a: "Sim. Quem usa o aplicativo não paga nada. Os mercados parceiros podem contratar planos do Portal do Mercado, e todo destaque pago aparece com a etiqueta \"Patrocinado\".",
  },
  {
    q: "Preciso criar uma conta?",
    a: "Não. Dá para montar listas, comparar preços e enviar cupons como visitante. A conta é necessária para favoritar e seguir mercados, ver o histórico de gastos, votar no Pexinxômetro e denunciar ofertas. Com ela, você também não perde suas listas e cupons ao trocar de aparelho.",
  },
  {
    q: "De onde vêm os preços?",
    a: "Das notas fiscais (NFC-e) enviadas pela comunidade, consultadas pela chave de acesso no serviço da Secretaria da Fazenda, e dos preços publicados pelos próprios mercados. Os preços aparecem sem identificar quem enviou o cupom.",
  },
  {
    q: "O preço do app é garantido?",
    a: "Não. Os preços são uma referência e podem estar desatualizados. O preço válido é o praticado no mercado na hora da compra. O Pexinxei não vende produtos nem intermedia compras.",
  },
  {
    q: "Os patrocínios mudam a comparação?",
    a: "Nunca. Um destaque pago não muda a ordem por preço nem o mercado escolhido para cada produto na divisão do carrinho.",
  },
  {
    q: "Como peço uma cópia ou a exclusão dos meus dados?",
    a: "No próprio aplicativo, em Perfil: \"Baixar meus dados\" gera uma cópia em arquivo e \"Excluir minha conta\" apaga a conta e os dados dela. Vale também para quem usa como visitante. Para outros pedidos, escreva para o nosso SAC. Os detalhes estão na Política de Privacidade.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="eyebrow">Comparador de preços de supermercado</p>
            <h1>Achou mais barato? <span className="brand-name">Pexinxei!</span></h1>
            <p className="lead">
              Compare os preços dos mercados da sua cidade com as notas fiscais da comunidade, divida a lista
              entre os mais baratos e saia de casa sabendo quanto vai economizar.
            </p>
            <StoreButtons place="topo" />
            <p className="hero-note">Grátis para quem compra. Funciona sem cadastro.</p>
          </div>
          <PhoneDemo />
        </div>
      </section>

      <section id="como-funciona" className="section">
        <div className="wrap">
          <p className="eyebrow">Como funciona</p>
          <h2>Três passos para pagar menos</h2>
          <ol className="steps">
            {steps.map((step, i) => (
              <li key={step.title} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="step-number">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <p className="eyebrow">O que tem no app</p>
          <h2>Tudo para fazer a compra do mês render mais</h2>
          <FeatureCards items={features} />
        </div>
      </section>

      <section className="section">
        <div className="wrap community">
          <div>
            <p className="eyebrow">Feito pela comunidade</p>
            <h2>Cada cupom enviado deixa a comparação melhor para todo mundo</h2>
            <p>
              Quanto mais gente envia as notas das compras, mais atualizados ficam os preços da sua região.
              Enviar é rápido: aponte a câmera para o QR Code do cupom e pronto. Você ainda ganha pontos por isso.
            </p>
          </div>
          <Receipt />
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap markets-cta">
          <div>
            <p className="eyebrow">Para mercados</p>
            <h2>Seu mercado no Pexinxei</h2>
            <p>
              Atualize preços, publique ofertas e stories, acompanhe a concorrência e veja quem segue seu mercado
              pelo Portal do Mercado.
            </p>
          </div>
          <Link href="/mercados" className="button button-yellow">Conheça o Portal do Mercado</Link>
        </div>
      </section>

      <section id="perguntas" className="section">
        <div className="wrap narrow">
          <p className="eyebrow">Dúvidas</p>
          <h2>Perguntas frequentes</h2>
          <div className="faq">
            {questions.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p className="faq-more">
            Ficou alguma dúvida? Escreva para <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </section>

      <section id="baixar" className="section download">
        <div className="wrap download-box">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" width={88} height={88} />
          <h2>Baixe o <span className="brand-name">Pexinxei</span></h2>
          <p>Comece como visitante, sem cadastro, e veja quanto dá para economizar na próxima compra.</p>
          <StoreButtons dark place="rodape" />
        </div>
      </section>
    </>
  );
}
