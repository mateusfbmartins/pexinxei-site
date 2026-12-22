"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { Icon } from "../icons";
import { sendMarketContact, type ContactState } from "./actions";

const ufs = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI",
  "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];
const plans = [
  { value: "", label: "Ainda não sei" },
  { value: "gratuito", label: "Gratuito" },
  { value: "basico", label: "Básico" },
  { value: "premium", label: "Premium" },
];

/** Mesmo limite da API (MarketContactService). */
const MESSAGE_MAX = 1000;

/** (19) 99999-0000 enquanto digita. */
function maskPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  const split = d.length === 11 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, split)}-${d.slice(split)}`;
}

export function ContactForm() {
  const params = useSearchParams();
  const requested = params.get("plano") ?? "";
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMarketContact, null);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  // Conta o envio no Umami (sem dados do formulário), quando ele está ligado.
  useEffect(() => {
    if (state?.ok) (window as { umami?: { track: (event: string, data?: object) => void } }).umami
      ?.track("contato-mercado", { plano: requested || "nao-informado" });
  }, [state, requested]);

  if (state?.ok) {
    return (
      <div className="contact-done" role="status">
        <span className="feature-icon"><Icon name="check" size={32} /></span>
        <h3>Pedido enviado!</h3>
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="contact-form">
      <label>Seu nome<input name="name" required maxLength={100} autoComplete="name" /></label>
      <label>Nome do mercado<input name="marketName" required maxLength={150} autoComplete="organization" /></label>
      <div className="form-row">
        <label className="grow">Cidade<input name="city" required maxLength={100} autoComplete="address-level2" /></label>
        <label>Estado
          <select name="uf" required defaultValue="">
            <option value="" disabled>UF</option>
            {ufs.map((uf) => <option key={uf}>{uf}</option>)}
          </select>
        </label>
      </div>
      <div className="form-row">
        <label className="grow">Telefone ou WhatsApp
          <input name="phone" required inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000"
            value={phone} onChange={(e) => setPhone(maskPhone(e.target.value))} pattern="\(\d{2}\) \d{4,5}-\d{4}"
            title="Telefone com DDD" />
        </label>
        <label className="grow">E-mail<input name="email" type="email" required maxLength={255} autoComplete="email" /></label>
      </div>
      <div className="form-row">
        <label>Lojas<input name="stores" type="number" min={1} max={10000} defaultValue={1} required /></label>
        <label className="grow">Plano de interesse
          <select name="plan" defaultValue={plans.some((p) => p.value === requested) ? requested : ""}>
            {plans.map((plan) => <option key={plan.value} value={plan.value}>{plan.label}</option>)}
          </select>
        </label>
      </div>
      <label>Mensagem <small>(opcional)</small>
        <textarea name="message" rows={3} maxLength={MESSAGE_MAX} value={message} onChange={(e) => setMessage(e.target.value)} />
        <small className="char-count" aria-hidden="true">{message.length}/{MESSAGE_MAX}</small>
      </label>
      {/* Armadilha para robôs: fica fora da tela e de leitores de tela. */}
      <label className="trap" aria-hidden="true">Site<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {state && !state.ok && <p className="form-error" role="alert">{state.message}</p>}
      <button type="submit" className="button no-arrow" disabled={pending}>
        <Icon name="send" size={20} />{pending ? "Enviando…" : "Quero meu mercado no Pexinxei"}
      </button>
      <p className="form-note">
        Usamos esses dados só para falar com você sobre o Portal do Mercado. Saiba mais na{" "}
        <Link href="/privacidade">Política de Privacidade</Link>.
      </p>
    </form>
  );
}
