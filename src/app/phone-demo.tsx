"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { qr } from "./receipt";

/*
 * Celular do topo da página inicial: telas de exemplo do app que trocam sozinhas. Os preços e mercados são
 * ilustrativos. Para quem prefere movimento reduzido, não troca sozinho (os pontos e o botão continuam funcionando).
 */

const INTERVAL = 4500;

type Screen = { key: string; label: string; body: ReactNode };

const screens: Screen[] = [
  {
    key: "carrinho",
    label: "Divida a lista entre os mercados mais baratos",
    body: (
      <>
        <p className="phone-title">Compra do mês</p>
        <div className="phone-saving">
          <small>Economia estimada</small>
          <strong>R$ 38,40</strong>
        </div>
        {[
          { market: "Mercado Bom Preço", items: "8 produtos", total: "R$ 142,30" },
          { market: "Supermercado Central", items: "5 produtos", total: "R$ 61,85" },
          { market: "Atacadão da Vila", items: "3 produtos", total: "R$ 47,10" },
        ].map((row, i) => (
          <div key={row.market} className="phone-row pop" style={{ animationDelay: `${150 + i * 150}ms` }}>
            <span className="phone-dot" />
            <div><strong>{row.market}</strong><small>{row.items}</small></div>
            <b>{row.total}</b>
          </div>
        ))}
      </>
    ),
  },
  {
    key: "comparar",
    label: "Compare o preço do produto em cada mercado",
    body: (
      <>
        <p className="phone-title">Café torrado 500 g</p>
        <small className="phone-sub">Preços dos últimos cupons enviados</small>
        {[
          { market: "Supermercado Central", price: "R$ 15,99", width: 62, best: true },
          { market: "Mercado Bom Preço", price: "R$ 17,49", width: 74 },
          { market: "Atacadão da Vila", price: "R$ 18,20", width: 80 },
          { market: "Mercado São José", price: "R$ 19,90", width: 92 },
        ].map((row, i) => (
          <div key={row.market} className={`phone-price pop${row.best ? " best" : ""}`} style={{ animationDelay: `${120 + i * 130}ms` }}>
            <div><strong>{row.market}</strong><b>{row.price}</b></div>
            <span className="bar"><span style={{ width: `${row.width}%`, animationDelay: `${250 + i * 130}ms` }} /></span>
            {row.best && <em>Mais barato</em>}
          </div>
        ))}
      </>
    ),
  },
  {
    key: "oferta",
    label: "Vote nas ofertas com o Pexinxômetro",
    body: (
      <>
        <p className="phone-title">Ofertas de quem você segue</p>
        <div className="phone-story">
          <small>Supermercado Central · até domingo</small>
          <strong>Picanha kg</strong>
          <span className="phone-story-price"><s>R$ 69,90</s> R$ 54,90</span>
        </div>
        <div className="phone-offer">
          <small>Pexinxômetro</small>
          <span className="meter"><span className="fill" /></span>
          <em>86 · Ótima pexinxa</em>
        </div>
        <div className="phone-votes">
          <span className="vote yes">É pexinxa!</span>
          <span className="vote">Tá caro</span>
        </div>
      </>
    ),
  },
  {
    key: "historico",
    label: "Veja se o preço de hoje está bom",
    body: (
      <>
        <p className="phone-title">Leite integral 1 L</p>
        <small className="phone-sub">Histórico de preços · 6 meses</small>
        <svg className="phone-chart" viewBox="0 0 260 120" aria-hidden="true">
          <line x1="0" y1="60" x2="260" y2="60" className="avg" />
          <polyline className="line" points="0,70 40,55 80,40 120,48 160,30 200,58 240,88 260,92" />
          <circle cx="260" cy="92" r="6" className="dot" />
        </svg>
        <div className="phone-saving phone-saving-yellow">
          <small>Hoje no Mercado Bom Preço</small>
          <strong>R$ 4,79</strong>
          <span>12% abaixo da média</span>
        </div>
      </>
    ),
  },
  {
    key: "cupom",
    label: "Envie o cupom e ajude quem compra perto de você",
    body: (
      <>
        <p className="phone-title">Enviar cupom</p>
        {/* Câmera apontada para um cupom fiscal: o papel ao fundo e a mira em volta do QR Code. */}
        <div className="phone-scan">
          <div className="scan-paper">
            <b>ATACADÃO DA VILA</b>
            <i style={{ width: "80%" }} />
            <i style={{ width: "62%" }} />
            <span className="scan-paper-items">
              <i style={{ width: "92%" }} /><i style={{ width: "74%" }} /><i style={{ width: "86%" }} />
            </span>
            <b className="scan-paper-total">TOTAL R$ 187,40</b>
            <svg className="scan-qr" viewBox="-1 -1 27 27" aria-hidden="true"><path d={qr} fill="currentColor" fillRule="evenodd" /></svg>
          </div>
          <span className="scan-frame"><span className="scan-line" /></span>
        </div>
        <div className="phone-row phone-ok pop" style={{ animationDelay: "1.4s" }}>
          <span className="check">✓</span>
          <div><strong>Cupom lido!</strong><small>14 produtos de Atacadão da Vila</small></div>
        </div>
        <small className="phone-sub pop" style={{ animationDelay: "1.7s" }}>Os preços já entram na comparação.</small>
      </>
    ),
  },
];

export function PhoneDemo() {
  const [index, setIndex] = useState(0);
  // null: ainda não mexeram no botão; troca sozinho, menos para quem prefere movimento reduzido.
  const [choice, setChoice] = useState<boolean | null>(null);
  const [hover, setHover] = useState(false);
  const playing = choice ?? true;

  useEffect(() => {
    const auto = choice ?? !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!auto || hover) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % screens.length), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [index, choice, hover]);

  return (
    <div className="phone-demo" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="phone-stage">
        <button type="button" className="phone-arrow" aria-label="Exemplo anterior"
          onClick={() => setIndex((i) => (i - 1 + screens.length) % screens.length)}>
          <ChevronLeft size={24} strokeWidth={2.6} aria-hidden="true" />
        </button>
        <div className="phone" aria-hidden="true">
          <div className="phone-screen">
            {screens.map((screen, i) => (
              <div key={screen.key} className={`phone-slide${i === index ? " active" : ""}`}>
                {/* Remonta a tela ativa para as animações internas recomeçarem a cada volta. */}
                {i === index ? <div className="phone-slide-body">{screen.body}</div> : null}
              </div>
            ))}
          </div>
        </div>
        <button type="button" className="phone-arrow" aria-label="Próximo exemplo"
          onClick={() => setIndex((i) => (i + 1) % screens.length)}>
          <ChevronRight size={24} strokeWidth={2.6} aria-hidden="true" />
        </button>
      </div>
      <p className="phone-caption" aria-live="polite">{screens[index].label}</p>
      <div className="phone-controls">
        {screens.map((screen, i) => (
          <button key={screen.key} type="button" className="phone-dot-button" aria-label={screen.label}
            aria-current={i === index ? "true" : undefined} onClick={() => setIndex(i)} />
        ))}
        <button type="button" className="phone-play" onClick={() => setChoice(!playing)}
          aria-label={playing ? "Pausar a troca das telas" : "Continuar a troca das telas"}>
          {playing ? "❚❚" : "▶"}
        </button>
      </div>
    </div>
  );
}
