"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';

interface QuestionPageProps {
  question: string;
  options: string[];
  subtitle?: string;
}

export default function QuestionPage({ question, options, subtitle }: QuestionPageProps) {
  const { setAnswer, nextStep } = useQuiz();

  const handleSelect = (option: string) => {
    setAnswer(question, option);
    nextStep();
  };

  return (
    <div className="flex-1 flex flex-col space-y-8 pt-8">
      <div className="space-y-4">
        <h2 className="font-headline font-semibold text-2xl leading-tight text-[#111111]">
          {question}
        </h2>
        {subtitle && (
          <p className="text-gray-500 text-lg leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="h-1 w-12 bg-primary rounded-full" />
      </div>

      <div className="flex flex-col space-y-4">
        {options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(option)}
            className="w-full text-left p-5 rounded-2xl border-2 border-border hover:border-primary hover:bg-red-50/30 transition-all duration-200 group flex items-center justify-between"
          >
            <span className="font-medium text-lg text-gray-800 group-hover:text-primary transition-colors">
              {option}
            </span>
            <div className="h-6 w-6 rounded-full border-2 border-gray-200 group-hover:border-primary group-hover:bg-primary transition-all flex items-center justify-center">
              <div className="h-2 w-2 rounded-full bg-white opacity-0 group-hover:opacity-100" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
