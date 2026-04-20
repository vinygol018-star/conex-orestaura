"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type QuizState = {
  step: number;
  answers: Record<string, string | string[]>;
  setStep: (step: number) => void;
  nextStep: () => void;
  setAnswer: (question: string, value: string | string[]) => void;
  totalSteps: number;
};

const QuizContext = createContext<QuizState | undefined>(undefined);

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  
  // Updated total steps: 23 (landing + 21 steps + sales)
  const totalSteps = 23; 

  const nextStep = () => {
    setStep((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  const setAnswer = (question: string, value: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [question]: value }));
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  return (
    <QuizContext.Provider value={{ step, answers, setStep, nextStep, setAnswer, totalSteps }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}
