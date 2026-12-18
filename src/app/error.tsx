"use client";

import Link from "next/link";
import { site } from "@/lib/site";

/** Erro inesperado numa página (por exemplo, a API fora do ar sem cópia anterior dos Termos). */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="hero hero-small">
      <div className="wrap narrow center">
        <p className="eyebrow">Ops</p>
        <h1>Não deu para abrir esta página agora</h1>
        <p className="lead">
          Tente de novo em alguns minutos. Se precisar, escreva para <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <div className="actions">
          <button type="button" className="button" onClick={reset}>Tentar de novo</button>
          <Link className="button button-ghost" href="/">Voltar ao início</Link>
        </div>
      </div>
    </section>
  );
}
