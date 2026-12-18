import {
  ChartSpline, Gauge, Images, Megaphone, ReceiptText, Scale, Sparkles, Split, Star, Tag, TrendingUp, UsersRound, Wallet,
  type LucideIcon,
} from "lucide-react";

/** Ícones dos cards (pacote Lucide). */
const icons = {
  receipt: ReceiptText,
  split: Split,
  megaphone: Megaphone,
  gauge: Gauge,
  chart: ChartSpline,
  wallet: Wallet,
  tag: Tag,
  stories: Images,
  compare: Scale,
  star: Star,
  team: UsersRound,
  growth: TrendingUp,
} satisfies Record<string, LucideIcon>;

export type FeatureIcon = keyof typeof icons;
export type FeatureCard = { icon: FeatureIcon; title: string; text: string; example: string };

/** Cards de recurso: ícone, número, o que faz em uma frase e um exemplo concreto. Aparecem em sequência ao rolar. */
export function FeatureCards({ items }: { items: FeatureCard[] }) {
  return (
    <div className="features">
      {items.map((item, i) => {
        const Icon = icons[item.icon];
        return (
          <article key={item.title} className="feature reveal" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
            <div className="feature-top">
              <span className="feature-icon"><Icon size={24} strokeWidth={2} aria-hidden="true" /></span>
              <span className="feature-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <p className="feature-example"><Sparkles size={15} aria-hidden="true" /><span>{item.example}</span></p>
          </article>
        );
      })}
    </div>
  );
}
