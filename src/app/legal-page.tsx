import { Markdown } from "./markdown";
import { getLegalDocument } from "@/lib/legal";
import { site } from "@/lib/site";

/** Página com o texto vigente dos Termos ou da Política, vindo da API. */
export async function LegalPage({ id, title }: { id: "termos" | "privacidade"; title: string }) {
  const document = await getLegalDocument(id);
  return (
    <article className="wrap legal">
      <h1>{document?.title ?? title}</h1>
      {document ? (
        <>
          <p className="legal-meta">Versão {document.version}, em vigor desde {document.effectiveDate}.</p>
          <Markdown text={document.content.replace(/^.*\n+Versão .*\n/, "")} />
        </>
      ) : (
        <p className="legal-meta">
          Não foi possível carregar o texto agora. Tente de novo em alguns minutos ou peça uma cópia
          em <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
    </article>
  );
}
