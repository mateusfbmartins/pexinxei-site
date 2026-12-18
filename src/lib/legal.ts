import { site } from "./site";

export type LegalDocument = { id: string; title: string; content: string };
export type LegalDocuments = { version: string; effectiveDate: string; documents: LegalDocument[] };

/**
 * Termos e Política vigentes, os mesmos que o app mostra (GET /api/v1/legal). Revalida a cada hora.
 * Se a API falhar com o site no ar, o erro é lançado de propósito: o Next continua servindo a última página
 * gerada com o texto e tenta de novo na próxima visita. Só no build (sem página anterior) a falha vira null,
 * e a página mostra o aviso para pedir uma cópia pelo SAC até a próxima revalidação.
 */
export async function getLegalDocument(id: "termos" | "privacidade") {
  if (!site.apiUrl) return null;
  try {
    const response = await fetch(`${site.apiUrl}/api/v1/legal`, { next: { revalidate: 3600 } });
    if (!response.ok) throw new Error(`API respondeu ${response.status}`);
    // A API responde no envelope Result: { success, value }.
    const body = (await response.json()) as { success?: boolean; value?: LegalDocuments } & Partial<LegalDocuments>;
    const data = body.value ?? (body as LegalDocuments);
    const document = data?.documents?.find((x) => x.id === id);
    if (!document) throw new Error(`Documento ${id} ausente na resposta`);
    return { ...document, version: data.version, effectiveDate: data.effectiveDate };
  } catch (error) {
    if (process.env.NEXT_PHASE === "phase-production-build") return null;
    throw new Error(`Não foi possível carregar ${id} da API: ${(error as Error).message}`);
  }
}
