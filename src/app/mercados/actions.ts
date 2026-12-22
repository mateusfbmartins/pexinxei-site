"use server";

import { headers } from "next/headers";
import { site } from "@/lib/site";

export type ContactState = { ok: boolean; message: string } | null;

/** Envios por IP numa janela de 10 minutos, guardados na memória do servidor do site. */
const recent = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const LIMIT = 5;

function throttled(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((at) => now - at < WINDOW);
  if (hits.length >= LIMIT) return true;
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return false;
}

/**
 * IP de quem enviou. Na Cloudflare vale o CF-Connecting-IP, que ela mesma escreve. Fora dela: X-Real-IP
 * (nginx) ou o último item do X-Forwarded-For; o primeiro vem do navegador e pode ser inventado.
 */
function clientIp(list: Headers) {
  const real = (list.get("cf-connecting-ip") ?? list.get("x-real-ip"))?.trim();
  if (real) return real;
  const forwarded = list.get("x-forwarded-for")?.split(",").map((x) => x.trim()).filter(Boolean);
  return forwarded?.at(-1) || "local";
}

/** O navegador envia cada quebra de linha como dois caracteres; volta para um, como o contador do formulário conta. */
const field = (data: FormData, name: string, max: number) =>
  String(data.get(name) ?? "").replace(/\r\n/g, "\n").trim().slice(0, max);

/** Formulário "Para mercados": confere os campos e manda o pedido à API com a chave do site. */
export async function sendMarketContact(_: ContactState, data: FormData): Promise<ContactState> {
  // Campo escondido que só robôs preenchem: finge sucesso e não grava nada.
  if (field(data, "website", 200)) return { ok: true, message: "Recebemos o seu pedido." };

  const input = {
    name: field(data, "name", 100),
    marketName: field(data, "marketName", 150),
    city: field(data, "city", 100),
    uf: field(data, "uf", 2),
    phone: field(data, "phone", 20),
    email: field(data, "email", 255),
    stores: Number(field(data, "stores", 6) || "1"),
    plan: field(data, "plan", 20) || null,
    message: field(data, "message", 1000) || null,
  };
  if (!input.name || !input.marketName || !input.city || !input.uf || !input.phone || !input.email) {
    return { ok: false, message: "Preencha os campos obrigatórios." };
  }

  const ip = clientIp(await headers());
  if (throttled(ip)) return { ok: false, message: "Muitos envios seguidos. Tente de novo em alguns minutos." };

  const key = process.env.SITE_CONTACT_KEY;
  if (!key || !site.apiUrl) return { ok: false, message: `O formulário está fora do ar. Escreva para ${site.email}.` };

  try {
    const response = await fetch(`${site.apiUrl}/api/v1/site/market-contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Site-Key": key },
      body: JSON.stringify(input),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const body = await response.json().catch(() => null) as { success?: boolean; error?: string } | null;
    if (response.ok && body?.success) {
      return { ok: true, message: "Recebemos o seu pedido. Em breve a gente entra em contato." };
    }
    if (response.status === 429) return { ok: false, message: "Muitos envios seguidos. Tente de novo em alguns minutos." };
    return { ok: false, message: body?.error || "Confira os campos e tente de novo." };
  } catch {
    return { ok: false, message: `Não foi possível enviar agora. Tente de novo ou escreva para ${site.email}.` };
  }
}
