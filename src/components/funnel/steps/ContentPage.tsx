"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';
import { Button } from '@/components/ui/button';

interface ContentPageProps {
  headline?: string;
  text?: string;
  cta?: string;
}

export default function ContentPage({ headline, text, cta = "Continuar" }: ContentPageProps) {
  const { nextStep } = useQuiz();

  return (
    <div className="flex-1 flex flex-col space-y-8 pt-6">
      {headline && (
        <div className="bg-red-50 p-8 rounded-3xl border border-red-100 flex flex-col items-center text-center space-y-4 shadow-sm">
          <h2 className="font-headline font-bold text-[#111111] leading-tight text-2xl">
            {headline}
          </h2>
        </div>
      )}

      <div className="space-y-6 text-[#444444] text-lg leading-relaxed px-2 text-center">
        {text ? (
          <p>{text}</p>
        ) : (
          <>
            <p>
              Muitos casamentos enfrentam crises profundas, e as soluções comuns que tentamos nem sempre trazem resultados…
            </p>
            <p>
              A maioria das pessoas não percebe os sinais da crise até que seja tarde demais. Mas se você está aqui, isso significa que ainda há tempo para mudar!
            </p>
            <p className="font-semibold text-[#111111]">
              Não se reconciliar pode causar traumas nos filhos para o resto da vida deles, e inclusíve criar crenças sobre relacionamentos, fazendo com que tenham relacionamentos conturbados também.
            </p>
          </>
        )}
      </div>

      <div className="pt-6">
        <Button 
          onClick={nextStep}
          className="w-full py-7 text-lg font-bold rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-lg uppercase"
        >
          {cta}
        </Button>
      </div>
    </div>
  );
}
