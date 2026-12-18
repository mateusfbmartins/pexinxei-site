import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero hero-small">
      <div className="wrap narrow center">
        <p className="eyebrow">Erro 404</p>
        <h1>Essa página não está na lista</h1>
        <p className="lead">O endereço pode ter mudado ou nunca ter existido.</p>
        <div className="actions"><Link className="button" href="/">Voltar ao início</Link></div>
      </div>
    </section>
  );
}
