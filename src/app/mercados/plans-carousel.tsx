"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Planos lado a lado. No computador é uma grade de 3 colunas e as setas ficam escondidas (CSS). Até 900px vira uma
 * faixa que desliza para o lado (com o dedo ou pelas setas, iguais às do exemplo do celular), um plano por vez.
 */
export function PlansCarousel({ count, children }: { count: number; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  // Acompanha o plano que está na tela, também quando a pessoa arrasta com o dedo.
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => {
      // O plano atual é o que tem o centro mais perto do centro da faixa.
      const middle = element.scrollLeft + element.clientWidth / 2;
      let nearest = 0;
      Array.from(element.children).forEach((child, i) => {
        const card = child as HTMLElement;
        const best = element.children[nearest] as HTMLElement;
        if (Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle) < Math.abs(best.offsetLeft + best.offsetWidth / 2 - middle)) nearest = i;
      });
      setIndex(nearest);
    };
    element.addEventListener("scroll", update, { passive: true });
    return () => element.removeEventListener("scroll", update);
  }, [count]);

  const go = (target: number) => {
    const element = track.current;
    const card = element?.children[target] as HTMLElement | undefined;
    if (!element || !card) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: card.offsetLeft - (element.clientWidth - card.offsetWidth) / 2, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <div className="plans-carousel">
      <button type="button" className="phone-arrow plans-arrow plans-prev" aria-label="Plano anterior"
        disabled={index === 0} onClick={() => go(index - 1)}>
        <ChevronLeft size={24} strokeWidth={2.6} aria-hidden="true" />
      </button>
      <div ref={track} className="plans">{children}</div>
      <button type="button" className="phone-arrow plans-arrow plans-next" aria-label="Próximo plano"
        disabled={index === count - 1} onClick={() => go(index + 1)}>
        <ChevronRight size={24} strokeWidth={2.6} aria-hidden="true" />
      </button>
      <div className="plans-dots" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <span key={i} className={i === index ? "on" : undefined} />)}
      </div>
    </div>
  );
}
