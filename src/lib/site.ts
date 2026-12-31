/**
 * Endereços e contatos do site. Tudo que ainda não existe (lojas de aplicativo, portal publicado)
 * vem de variáveis de ambiente: sem valor, o site mostra "Em breve" em vez de um link quebrado.
 */
const clean = (value: string | undefined) => value?.trim().replace(/\/+$/, "") || undefined;
/** Endereço com protocolo: "www.pexinxei.com.br" vira "https://www.pexinxei.com.br". */
const withProtocol = (value: string | undefined) => {
  const url = clean(value);
  return url && !/^https?:\/\//i.test(url) ? `https://${url}` : url;
};

export const site = {
  name: "Pexinxei",
  url: withProtocol(process.env.SITE_URL) ?? "https://pexinxei.com.br",
  description:
    "Compare preços de supermercado com cupons fiscais da comunidade, divida sua lista entre os mercados mais baratos e acompanhe as ofertas dos mercados da sua cidade.",
  email: "sac@pexinxei.com.br",
  /** WhatsApp do atendimento: o número como aparece no rodapé. O link é montado a partir dele. */
  whatsapp: "+55 19 99428-5534",
  /** Denúncias de conteúdo: os mesmos endereços dos Termos e da Política (LegalDocuments.ReportEmails, na API). */
  reportEmail: "denuncia@pexinxei.com.br",
  reportEmailEnglish: "complaint@pexinxei.com.br",
  playStoreUrl: withProtocol(process.env.PLAY_STORE_URL),
  appStoreUrl: withProtocol(process.env.APP_STORE_URL),
  marketPortalUrl: withProtocol(process.env.MARKET_PORTAL_URL),
  /** API do Pexinxei. Sem valor (enquanto a API não está publicada), Termos e formulário mostram o aviso do SAC. */
  apiUrl: withProtocol(process.env.PEXINXEI_API_URL),
};

/**
 * Empresa responsável, no rodapé. Só aparece com COMPANY_NAME: use os mesmos dados de Legal__CompanyName, Legal__Cnpj e
 * Legal__Address da API, que preenchem os Termos e a Política.
 */
export const company = {
  name: process.env.COMPANY_NAME?.trim() || undefined,
  cnpj: process.env.COMPANY_CNPJ?.trim() || undefined,
  address: process.env.COMPANY_ADDRESS?.trim() || undefined,
};

/**
 * Umami (contagem de visitas sem cookies). Só liga com UMAMI_WEBSITE_ID. O script vem do Umami Cloud, salvo
 * UMAMI_SCRIPT_URL (Umami próprio); UMAMI_HOST_URL troca o endereço que recebe os dados.
 * No Umami Cloud o script manda os dados para gateway.umami.is.
 */
const umamiScript = withProtocol(process.env.UMAMI_SCRIPT_URL) ?? "https://cloud.umami.is/script.js";
const umamiHost = withProtocol(process.env.UMAMI_HOST_URL);
export const umami = {
  websiteId: process.env.UMAMI_WEBSITE_ID?.trim() || undefined,
  scriptUrl: umamiScript,
  hostUrl: umamiHost,
  /** Origens que a CSP precisa liberar: o script e quem recebe os dados. */
  scriptOrigin: new URL(umamiScript).origin,
  sendOrigin: umamiHost ? new URL(umamiHost).origin
    : new URL(umamiScript).hostname === "cloud.umami.is" ? "https://gateway.umami.is" : new URL(umamiScript).origin,
};

/** Conversa no WhatsApp com o número do atendimento. */
export const whatsappUrl = withProtocol(process.env.WHATSAPP_URL) ?? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;

/**
 * Redes sociais do rodapé. Nas redes sem perfil do Pexinxei configurado (FACEBOOK_URL etc.), o ícone leva para a página
 * inicial da rede, como os botões das lojas.
 */
export const socials = ([
  { icon: "instagram", label: "Instagram", url: withProtocol(process.env.INSTAGRAM_URL) ?? "https://www.instagram.com/pexinxei.com.br/" },
  { icon: "facebook", label: "Facebook", url: withProtocol(process.env.FACEBOOK_URL) ?? "https://www.facebook.com/" },
  { icon: "tiktok", label: "TikTok", url: withProtocol(process.env.TIKTOK_URL) ?? "https://www.tiktok.com/" },
  { icon: "youtube", label: "YouTube", url: withProtocol(process.env.YOUTUBE_URL) ?? "https://www.youtube.com/" },
  { icon: "linkedin", label: "LinkedIn", url: withProtocol(process.env.LINKEDIN_URL) ?? "https://www.linkedin.com/" },
  { icon: "whatsapp", label: "WhatsApp", url: whatsappUrl },
] as const);

export const mailto = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
