import type { Metadata } from "next";
import { Suspense } from "react";
import { FeatureCards, type FeatureCard } from "../feature-cards";
import { Icon } from "../icons";
import { ContactForm } from "./contact-form";
import { PlansCarousel } from "./plans-carousel";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Para mercados",
  description:
    "Portal do Mercado do Pexinxei: atualize preços, publique ofertas e stories, acompanhe a concorrência e apareça para quem compra na sua região.",
};

const benefits: FeatureCard[] = [
  { icon: "tag", title: "Preço sempre certo", text: "Você atualiza os preços e eles aparecem no app na hora.", example: "Subiu uma planilha com 2.000 produtos e pronto." },
  { icon: "megaphone", title: "Ofertas para quem segue", text: "Publique ofertas com data de início e fim.", example: "\"Café 500 g por R$ 15,99 até domingo\"." },
  { icon: "stories", title: "Stories com fotos", text: "Mostre a loja, as novidades e as ofertas do dia.", example: "Foto do hortifrúti fresquinho de manhã." },
  { icon: "compare", title: "Compare com a concorrência", text: "Veja o seu preço ao lado dos mercados da região.", example: "Seu arroz está R$ 1,20 acima da média." },
  { icon: "gauge", title: "Pexinxômetro", text: "Os clientes votam se a oferta é boa ou se está cara.", example: "Sua oferta de picanha: Ótima pexinxa." },
  { icon: "star", title: "Destaque no app", text: "Apareça primeiro na lista, na busca e no carrinho.", example: "Sempre com a etiqueta \"Patrocinado\"." },
  { icon: "team", title: "Sua equipe junto", text: "Cada pessoa entra com a própria senha e permissões.", example: "Gerente, operador, marketing ou analista." },
  { icon: "growth", title: "Desempenho", text: "Acompanhe quantas pessoas veem e seguem seu mercado.", example: "Quantos seguidores você ganhou no mês." },
  { icon: "receipt", title: "Já tem dados seus", text: "Os clientes já enviam cupons fiscais da sua loja.", example: "Seus preços já aparecem na comparação." },
];

const plans = [
  {
    code: "gratuito", name: "Gratuito", text: "Para começar a cuidar dos preços do seu mercado.",
    items: ["Preços e catálogo de produtos", "Importação de até 300 linhas", "Até 2 pessoas da equipe"],
  },
  {
    code: "basico", name: "Básico", text: "Para quem quer atrair clientes com ofertas.", highlight: true,
    items: ["Tudo do Gratuito", "Até 20 ofertas e 3 stories", "Comparação com a concorrência", "Destaques patrocinados",
      "Importação de até 5.000 linhas", "Até 5 pessoas da equipe"],
  },
  {
    code: "premium", name: "Premium", text: "Para redes e mercados que querem tudo.",
    items: ["Tudo do Básico", "Ofertas, stories e equipe sem limite", "Desempenho do mercado no app", "7 dias de destaque por mês inclusos"],
  },
];

export default function MarketsPage() {
  return (
    <>
      <section className="hero hero-small">
        <div className="wrap narrow center">
          <p className="eyebrow">Portal do Mercado</p>
          <h1>Seu mercado na palma da mão de quem compra</h1>
          <p className="lead">
            Quem usa o Pexinxei já compara os preços do seu mercado com os cupons da comunidade. Com o Portal do
            Mercado, você mesmo mantém os preços certos e mostra suas ofertas.
          </p>
          <div className="actions">
            <a className="button" href="#contato">Quero meu mercado no Pexinxei</a>
            {site.marketPortalUrl && (
              <a className="button button-ghost" href={site.marketPortalUrl}>Já sou parceiro: entrar</a>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">O que o portal faz</p>
          <h2>Tudo que o seu mercado precisa para aparecer bem</h2>
          <FeatureCards items={benefits} />
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <p className="eyebrow">Planos</p>
          <h2>Comece grátis e cresça quando quiser</h2>
          <PlansCarousel count={plans.length}>
            {plans.map((plan, i) => (
              <article key={plan.name} className={`plan reveal${plan.highlight ? " plan-highlight" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}>
                {plan.highlight && <span className="tag">Recomendado</span>}
                <h3>{plan.name}</h3>
                <p>{plan.text}</p>
                <p className="plan-price">{plan.code === "gratuito" ? "R$ 0" : "Sob consulta"}</p>
                <ul>
                  {plan.items.map((item) => <li key={item}><Icon name="check" size={18} />{item}</li>)}
                </ul>
                <a className={`button${plan.highlight ? "" : " button-ghost"}`} href={`?plano=${plan.code}#contato`}>
                  Quero o {plan.name}
                </a>
              </article>
            ))}
          </PlansCarousel>
          <p className="plans-note">Também montamos planos personalizados para redes com várias lojas.</p>
        </div>
      </section>

      <section id="contato" className="section">
        <div className="wrap contact">
          <div className="contact-text">
            <p className="eyebrow">Fale com a gente</p>
            <h2>Vamos colocar seu mercado no Pexinxei?</h2>
            <p className="lead">Preencha o formulário e a nossa equipe chama você para mostrar o portal e ajudar a configurar tudo.</p>
            <ol className="contact-steps">
              <li><span>1</span>Você envia seus dados</li>
              <li><span>2</span>A gente liga ou chama no WhatsApp</li>
              <li><span>3</span>Seu mercado entra no portal</li>
            </ol>
          </div>
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
