"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';
import LandingPage from './steps/LandingPage';
import QuestionPage from './steps/QuestionPage';
import ContentPage from './steps/ContentPage';
import MultiSelectPage from './steps/MultiSelectPage';
import LoadingPage from './steps/LoadingPage';
import ResultPage from './steps/ResultPage';
import TransitionPage from './steps/TransitionPage';
import SalesPage from './steps/SalesPage';
import ProgressBar from './ProgressBar';

export default function FunnelSteps() {
  const { step } = useQuiz();

  const renderStep = () => {
    switch (step) {
      case 0: return <LandingPage />;
      case 1: return <QuestionPage 
        question="Há quanto tempo vocês estão juntos?" 
        options={["Menos de 1 ano", "De 1 à 5 anos", "De 5 à 10 anos", "Mais de 10 anos"]} 
      />;
      case 2: return <QuestionPage 
        question="Vocês tem filhos?" 
        options={["Sim, temos filhos", "Não temos filhos", "Ele tem um filho(a) de outro relacionamento", "Eu tenho filho de outro relacionamento"]} 
      />;
      case 3: return <QuestionPage 
        question="Você sente que o amor e a conexão entre vocês diminuíram com o tempo?" 
        options={["Sim, sinto ele mais frio e distante", "Sim, brigamos quase sempre que tentamos conversar", "Sim, quase nem conversamos mais", "Tenho medo que isso aconteça"]} 
      />;
      case 4: return <QuestionPage 
        question="Você já tentou alguma dessas soluções para melhorar seu casamento?" 
        options={["Já tentei conversar, mas não melhorou", "Já tentamos procurar ajuda e aconselhamento", "Nunca tentamos nada, ele não da brechas", "Não sei mais o que fazer"]} 
      />;
      case 5: return <ContentPage />;
      case 6: return <MultiSelectPage />;
      case 7: return <LoadingPage progress={88} text="Analisando... Estamos analisando suas respostas..." />;
      case 8: return <ResultPage />;
      case 9: return <TransitionPage />;
      case 10: return <LoadingPage progress={90} text="Preparando... Estamos preparando seu guia exclusivo..." />;
      case 11: return <SalesPage />;
      default: return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-[480px] min-h-screen relative flex flex-col">
        {step > 0 && step < 11 && <ProgressBar />}
        <main className="flex-1 flex flex-col p-6 pt-12 animate-fade-in-up">
          {renderStep()}
        </main>
      </div>
    </div>
  );
}
