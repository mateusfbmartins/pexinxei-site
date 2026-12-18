"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Faz os elementos com a classe "reveal" aparecerem ao entrar na tela. Sem JavaScript, ou com movimento reduzido,
 * tudo aparece direto (o CSS só esconde quando o <html> tem a classe "js-reveal").
 *
 * Fica no layout, que não é montado de novo ao trocar de página pelos links: por isso procura os elementos de novo
 * a cada mudança de endereço. Sem isso, os cards da página nova ficavam escondidos até recarregar.
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("shown");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    const watch = () => document.querySelectorAll(".reveal:not(.shown)").forEach((element) => observer.observe(element));
    watch();
    // Conteúdo que chega depois (página nova ainda carregando) também é observado.
    const mutations = new MutationObserver(watch);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); mutations.disconnect(); };
  }, [pathname]);

  return null;
}
