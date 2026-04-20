"use client";

import React, { useState } from 'react';
import { useQuiz } from '@/context/QuizContext';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

export default function MultiSelectPage() {
  const { setAnswer, nextStep } = useQuiz();
  const [selected, setSelected] = useState<string[]>([]);

  const options = [
    "Falta diálogo",
    "Há frieza e distanciamento, especialmente do seu marido",
    "Dúvidas sobre a fidelidade do cônjuge",
    "Sentimento que ele não me prioriza",
    "Sinto que estou enfrentando tudo sozinha, sem apoio",
    "Temos dificuldades em resolver os conflitos que surgem",
    "Ele não me escuta"
  ];

  const toggleOption = (option: string) => {
    setSelected(prev => 
      prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
    );
  };

  const handleContinue = () => {
    setAnswer("Como você descreveria seu casamento hoje?", selected);
    nextStep();
  };

  return (
    <div className="flex-1 flex flex-col space-y-6 pt-6 pb-10">
      <div className="space-y-2">
        <h2 className="font-headline font-semibold text-2xl leading-tight text-[#111111]">
          Como você descreveria seu casamento hoje?
        </h2>
        <p className="text-primary font-medium">Selecione quantas opções forem necessárias!</p>
      </div>

      <div className="flex flex-col space-y-3">
        {options.map((option, idx) => {
          const isSelected = selected.includes(option);
          return (
            <button
              key={idx}
              onClick={() => toggleOption(option)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between ${
                isSelected 
                ? 'border-primary bg-red-50/50' 
                : 'border-border hover:border-gray-400'
              }`}
            >
              <span className={`text-base font-medium ${isSelected ? 'text-primary' : 'text-gray-700'}`}>
                {option}
              </span>
              <div className={`h-6 w-6 rounded-md border-2 transition-colors flex items-center justify-center ${
                isSelected ? 'bg-primary border-primary' : 'border-gray-200 bg-white'
              }`}>
                {isSelected && <Check size={16} className="text-white" />}
              </div>
            </button>
          );
        })}
      </div>

      <div className="pt-6">
        <Button 
          onClick={handleContinue}
          disabled={selected.length === 0}
          className="w-full py-7 text-lg font-bold rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-lg disabled:opacity-50"
        >
          Continuar
        </Button>
      </div>
    </div>
  );
}
