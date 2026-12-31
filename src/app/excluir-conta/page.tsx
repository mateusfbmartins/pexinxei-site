import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Excluir conta",
  description: "Como excluir a sua conta do Pexinxei e os seus dados, pelo aplicativo ou por e-mail.",
};

const subject = "Excluir minha conta do Pexinxei";
const body = [
  "Quero excluir a minha conta do Pexinxei e os dados ligados a ela.",
  "",
  "E-mail da conta:",
  "Nome de usuário (se lembrar):",
].join("\r\n");
const link = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Endereço pedido pela Google Play (Segurança dos dados > Exclusão de dados). Não pode depender do app instalado. */
export default function DeleteAccountPage() {
  return (
    <article className="wrap legal">
      <h1>Excluir a conta do Pexinxei</h1>
      <p className="legal-meta">Você pode pedir a exclusão por aqui, mesmo sem o aplicativo instalado.</p>
      <p><a className="button" href={link}>Pedir exclusão por e-mail</a></p>
      <p>Se o botão não abrir o seu e-mail, escreva para {site.email} com o assunto &quot;{subject}&quot;.</p>
      <p>
        Envie o pedido pelo mesmo e-mail da conta, para sabermos que é você. Respondemos em até 15 dias e avisamos quando a
        conta for excluída.
      </p>

      <h2>Pelo aplicativo, na hora</h2>
      <ol>
        <li>Abra o Pexinxei e entre em Perfil.</li>
        <li>Toque em Termos e privacidade e depois em Excluir minha conta.</li>
        <li>Confirme com a sua senha ou com a conta Google.</li>
      </ol>
      <p>Quem usa o aplicativo como visitante também pode excluir os dados, pelo mesmo caminho.</p>

      <h2>O que é apagado</h2>
      <p>
        A conta, as listas, as comparações de carrinho, os favoritos, os alertas de preço, os mercados seguidos, os clubes de desconto marcados, os
        stories vistos, as avaliações de mercados, os cupons e o registro do aceite dos termos. Não dá para desfazer.
      </p>

      <h2>O que continua guardado</h2>
      <ul>
        <li>Preços vindos dos cupons, reportes e denúncias, sem identificar você.</li>
        <li>Registros de acesso (conta, data, hora e endereço IP), por 6 meses, como exige o Marco Civil da Internet.</li>
      </ul>
      <p>
        Os detalhes estão na <Link href="/privacidade">Política de Privacidade</Link>.
      </p>
    </article>
  );
}
