"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export default function TransitionPage() {
  const { nextStep } = useQuiz();

  return (
    <div className="flex-1 flex flex-col items-center justify-center space-y-10 py-10 text-center">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="relative bg-primary p-8 rounded-full text-white shadow-2xl">
          <Heart size={64} fill="currentColor" />
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="font-headline font-bold text-2xl md:text-3xl text-[#111111] leading-tight px-4">
          Quando aplicamos os princípios certos no casamento é impossível dar errado!
        </h2>
        <p className="text-gray-600 text-lg max-w-xs mx-auto">
          Você está a um passo de acessar o método que já restaurou milhares de lares.
        </p>
      </div>

      <div className="w-full pt-6">
        <Button 
          onClick={nextStep}
          className="w-full py-8 text-base md:text-lg font-bold rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-xl uppercase px-4"
        >
          QUERO ESSE MILAGRE NA MINHA VIDA TAMBÉM!
        </Button>
      </div>
    </div>
  );
}
