// Em: app/lib/actions.ts

"use server"; // Mágica do Next.js: diz que essa função roda no servidor.

import { Resend } from "resend";
import { RewardEmailTemplate } from "@/emails/RewardEmailTemplate"; // O @/ é um atalho para a pasta raiz do projeto

// Inicializa o Resend com a chave que estará na Vercel
const resend = new Resend(process.env.RESEND_API_KEY);

// Define os tipos de resposta que a função pode retornar
type State = {
  error?: string;
  success?: string;
};

// A nossa Server Action!
export async function submitQuizAndSendReward(
  prevState: State,
  formData: FormData
): Promise<State> {
  const email = formData.get("email") as string;

  // Validação simples para garantir que o email foi preenchido
  if (!email) {
    return { error: "O campo de email é obrigatório." };
  }

  try {
    // 1. Tenta enviar o email para o seu novo lead
    const { data, error } = await resend.emails.send({
      from: "Plannerê <contato@plannere.shop>", // IMPORTANTE: Use um email do seu domínio verificado no Resend
      to: [email], // Envia para o email que o usuário digitou
      subject: "Aqui está sua recompensa da Plannerê! ✨",
      react: RewardEmailTemplate({
        productUrl:
          "https://drive.google.com/drive/folders/13yIilUHFmW9RISf-deJeMU_QbqDmNQXW", // Substitua pelo link real
      }),
    });

    // Se o Resend retornar um erro, informe o usuário
    if (error) {
      console.error("Erro do Resend:", error);
      return {
        error: "Ocorreu um erro ao enviar seu prêmio. Tente novamente.",
      };
    }

    // 2. (Opcional, mas recomendado) Envia uma notificação para você mesmo
    await resend.emails.send({
      from: "Notificação do Site <sistema@plannere.shop>",
      to: ["contato.plannere@gmail.com"], // Coloque seu email aqui
      subject: "🎉 Novo Lead Capturado na LP!",
      html: `<p>Um novo lead se cadastrou com o email: <strong>${email}</strong></p>`,
    });

    // Se tudo deu certo, retorna uma mensagem de sucesso
    return {
      success:
        "Prêmio enviado! Verifique sua caixa de entrada (e a pasta de spam).",
    };
  } catch (e) {
    // Se ocorrer um erro inesperado no código
    console.error("Erro inesperado:", e);
    return { error: "Algo deu muito errado no servidor. Contate o suporte." };
  }
}
// Forçando um novo deploy em: 14/10/2025 02:59
