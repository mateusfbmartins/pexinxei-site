import type { Metadata } from "next";
import { LegalPage } from "../legal-page";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como o Pexinxei trata os seus dados pessoais.",
};

export default function PrivacyPage() {
  return <LegalPage id="privacidade" title="Política de Privacidade" />;
}
