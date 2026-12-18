import type { Metadata } from "next";
import { LegalPage } from "../legal-page";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Termos de Uso", description: "Termos de Uso do aplicativo Pexinxei." };

export default function TermsPage() {
  return <LegalPage id="termos" title="Termos de Uso" />;
}
