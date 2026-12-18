"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/**
 * Link para a página inicial (logo e nome Pexinxei). Em outra página, abre a inicial no topo. Já na inicial, sobe
 * para o topo e tira o "#seção" do endereço; sem isso o clique não fazia nada depois de usar o menu.
 */
export function HomeLink(props: Omit<ComponentProps<typeof Link>, "href">) {
  const pathname = usePathname();
  return (
    <Link
      {...props}
      href="/"
      onClick={(event) => {
        props.onClick?.(event);
        if (pathname !== "/" || event.defaultPrevented) return;
        event.preventDefault();
        window.scrollTo({ top: 0 });
        history.replaceState(history.state, "", "/");
      }}
    />
  );
}
