"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  const { nextStep } = useQuiz();

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 py-10">
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl mb-4 group">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        <img 
          src="https://picsum.photos/seed/marriage/600/400" 
          alt="Casal Restaurado"
          className="w-full h-full object-cover grayscale-[0.3] group-hover:scale-105 transition-transform duration-700"
          data-ai-hint="marriage couple"
        />
        <div className="absolute inset-0 flex items-end justify-center pb-6 z-20">
          <div className="px-4 py-1 bg-primary/90 text-white rounded-full text-xs font-bold tracking-widest animate-pulse">
            GRATUITO POR TEMPO LIMITADO
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h1 className="font-headline font-bold text-2xl md:text-3xl leading-tight text-[#111111] uppercase">
          RESPONDA AO TESTE GRATUITO E DESCUBRA COMO SALVAR SEU CASAMENTO.
        </h1>
        <p className="text-[#444444] text-lg max-w-sm mx-auto">
          Uma análise rápida de 2 minutos para identificar o nível de risco do seu relacionamento.
        </p>
      </div>

      <div className="w-full pt-8">
        <Button 
          onClick={nextStep}
          className="w-full py-8 text-lg font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all bg-primary hover:bg-primary/90 text-white animate-bounce-subtle"
        >
          INICIAR TESTE GRÁTIS!
        </Button>
      </div>

      <footer className="pt-12 text-gray-400 text-sm">
        Feito com o XQuiz
      </footer>
    </div>
  );
}
