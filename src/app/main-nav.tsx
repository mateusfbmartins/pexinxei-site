"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Seções da página inicial que têm link no menu, na ordem em que aparecem. */
const homeSections = ["como-funciona", "perguntas"];

/**
 * Menu do cabeçalho. O link da página ou da seção em que a pessoa está fica em amarelo: "Para mercados" na página de
 * mercados e, na página inicial, "Como funciona" ou "Dúvidas" enquanto a seção estiver na tela.
 */
export function MainNav() {
  const pathname = usePathname();
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const update = () => {
      // A seção atual é a que ocupa mais espaço na tela, desde que ocupe pelo menos 40% dela ou apareça inteira
      // (a de Dúvidas é curta e fica perto do fim, então pode nunca encher a tela).
      const height = window.innerHeight;
      let current: string | null = null;
      let best = 0;
      for (const id of homeSections) {
        const element = document.getElementById(id);
        if (!element) continue;
        const box = element.getBoundingClientRect();
        const visible = Math.max(0, Math.min(box.bottom, height) - Math.max(box.top, 0));
        const whole = box.top >= 0 && box.bottom <= height;
        if ((visible >= height * 0.4 || (whole && visible > 0)) && visible > best) {
          best = visible;
          current = id;
        }
      }
      setSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const current = (active: boolean) => (active ? { "aria-current": "location" as const, className: "active" } : {});
  const onHome = pathname === "/";

  return (
    <nav aria-label="Principal">
      <Link href="/#como-funciona" {...current(onHome && section === "como-funciona")}>Como funciona</Link>
      <Link href="/#perguntas" {...current(onHome && section === "perguntas")}>Dúvidas</Link>
      <Link href="/mercados" {...(pathname.startsWith("/mercados") ? { "aria-current": "page" as const, className: "active" } : {})}>
        Para mercados
      </Link>
      <Link href="/#baixar" className="nav-cta">Baixar o app</Link>
    </nav>
  );
}
