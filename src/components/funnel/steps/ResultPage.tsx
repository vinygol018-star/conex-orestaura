"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';
import { Button } from '@/components/ui/button';
import { AlertCircle, TrendingUp } from 'lucide-react';

export default function ResultPage() {
  const { nextStep } = useQuiz();

  return (
    <div className="flex-1 flex flex-col space-y-8 pt-6 pb-12">
      <div className="text-center space-y-2">
        <h2 className="font-headline font-bold text-2xl text-[#111111] uppercase tracking-tight">
          Análise inicial do seu perfil
        </h2>
      </div>

      <div className="bg-red-50 border-2 border-primary/20 rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-10">
          <AlertCircle size={80} className="text-primary" />
        </div>
        
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-primary text-white p-1 rounded-full">
            <AlertCircle size={20} />
          </div>
          <span className="font-bold text-primary uppercase text-sm tracking-wider">Alerta Grave</span>
        </div>

        <p className="text-[#111111] text-lg font-semibold leading-relaxed relative z-10">
          De acordo com suas respostas seu relacionamento pode acabar nos próximos 2 anos se não tomar uma atitude hoje!
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 text-center shadow-sm">
          <div className="text-4xl font-black text-primary mb-1">93%</div>
          <div className="text-sm font-bold text-gray-500 uppercase tracking-tighter">Probabilidade</div>
        </div>
        <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 text-center shadow-sm flex flex-col items-center justify-center">
          <div className="text-primary mb-2">
            <TrendingUp size={24} />
          </div>
          <div className="text-sm font-bold text-gray-800 leading-tight uppercase">Resultado: Altas 😞</div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-3xl p-6 space-y-4">
        <h4 className="font-bold text-center text-gray-800">Próximos passos recomendados:</h4>
        <ul className="space-y-3">
          {['Identificar gatilhos de briga', 'Reestabelecer conexão emocional', 'Seguir um guia passo a passo'].map((item, i) => (
            <li key={i} className="flex items-start space-x-3">
              <div className="h-5 w-5 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold">{i+1}</span>
              </div>
              <span className="text-gray-600 font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4">
        <Button 
          onClick={nextStep}
          className="w-full py-8 text-lg font-black rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-xl animate-pulse"
        >
          QUERO SALVAR MEU CASAMENTO!
        </Button>
      </div>
    </div>
  );
}
