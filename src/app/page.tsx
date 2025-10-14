// Em: app/page.tsx

"use client"; // Essencial: torna o componente interativo para o navegador

import React, { useState } from 'react';
import { useFormState, useFormStatus } from "react-dom";
import { submitQuizAndSendReward } from "./lib/actions"; // Importa nossa Server Action

// --- Componentes Auxiliares ---

// 1. Componente para o botão de envio, que mostra "Enviando..."
function SubmitButton() {
  const { pending } = useFormStatus(); // Hook do React para saber o status do formulário
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full px-6 py-3 mt-4 text-lg font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-700 disabled:bg-gray-400"
    >
      {pending ? "Enviando..." : "Receber meu Prêmio!"}
    </button>
  );
}

// --- Dados do Quiz ---
const quizQuestions = [
  {
    question: "Qual seu maior desafio ao se organizar hoje?",
    answers: ["Falta de tempo", "Procrastinação", "Muitas ferramentas", "Não sei por onde começar"],
  },
  {
    question: "Com que frequência você usa um planner ou agenda?",
    answers: ["Todo dia", "Algumas vezes na semana", "Raramente", "Nunca usei"],
  },
  {
    question: "Qual formato de planner você prefere?",
    answers: ["Digital (tablet/app)", "Físico (papel)", "Ambos", "Não tenho preferência"],
  },
];

// --- Componente Principal da Página ---
export default function LandingPage() {
  // Gerencia o passo atual do quiz (0 = início, 1, 2, 3 = perguntas, 4 = formulário)
  const [step, setStep] = useState(0);
  
  // Conecta o formulário à nossa Server Action e gerencia o estado (sucesso/erro)
  const [state, formAction] = useFormState(submitQuizAndSendReward, {});

  // Se o formulário foi enviado com sucesso, mostra a tela de agradecimento
  if (state?.success) {
    return (
      <main className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-full max-w-md p-8 text-center bg-white rounded-lg shadow-lg">
          <h1 className="text-4xl font-bold text-green-500">🎉 Tudo Certo!</h1>
          <p className="mt-4 text-lg text-gray-700">{state.success}</p>
          <p className="mt-2 text-gray-600">Enviamos o link para o seu produto no email que você cadastrou. Chega em instantes!</p>
        </div>
      </main>
    );
  }

  // Renderiza a página principal com o quiz
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-2xl p-8 mx-4 space-y-6 bg-white rounded-2xl shadow-xl">
        
        {/* Passo 0: Tela Inicial */}
        {step === 0 && (
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800">Descubra o Planner Ideal para Você!</h1>
            <p className="mt-4 text-xl text-gray-600">
              Responda 3 perguntas rápidas e ganhe um presente exclusivo para turbinar sua organização.
            </p>
            <button
              onClick={() => setStep(1)}
              className="px-8 py-4 mt-8 text-xl font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
            >
              Começar o Quiz!
            </button>
          </div>
        )}

        {/* Passos 1, 2, 3: As Perguntas do Quiz */}
        {step > 0 && step <= quizQuestions.length && (
          <div className="text-center">
            <p className="mb-2 font-semibold text-purple-600">Pergunta {step} de {quizQuestions.length}</p>
            <h2 className="text-3xl font-bold text-gray-800">{quizQuestions[step - 1].question}</h2>
            <div className="grid grid-cols-1 gap-4 mt-8 sm:grid-cols-2">
              {quizQuestions[step - 1].answers.map((answer) => (
                <button
                  key={answer}
                  onClick={() => setStep(step + 1)}
                  className="p-4 text-lg font-medium text-gray-700 bg-gray-100 border-2 border-transparent rounded-lg hover:bg-purple-100 hover:border-purple-500"
                >
                  {answer}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Passo 4: Formulário de Email */}
        {step > quizQuestions.length && (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800">Você está a um passo de ganhar seu prêmio! 🏆</h2>
            <p className="mt-2 text-lg text-gray-600">Deixe seu melhor email abaixo para receber o acesso imediatamente.</p>
            
            <form action={formAction} className="mt-6">
              <input
                type="email"
                id="email"
                name="email"
                placeholder="seu.melhor.email@exemplo.com"
                required
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
              />
              <SubmitButton />
              {state?.error && <p className="mt-2 font-semibold text-red-500">{state.error}</p>}
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
