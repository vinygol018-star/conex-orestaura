"use client";

import React, { useEffect } from 'react';
import { useQuiz } from '@/context/QuizContext';

interface LoadingPageProps {
  progress: number;
  text: string;
}

export default function LoadingPage({ progress, text }: LoadingPageProps) {
  const { nextStep } = useQuiz();

  useEffect(() => {
    const timer = setTimeout(() => {
      nextStep();
    }, 2500);
    return () => clearTimeout(timer);
  }, [nextStep]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center space-y-10 py-10">
      <div className="relative h-40 w-40 flex items-center justify-center">
        {/* Animated circular progress loader */}
        <svg className="h-full w-full transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="currentColor"
            strokeWidth="10"
            fill="transparent"
            className="text-gray-100"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="currentColor"
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={440}
            strokeDashoffset={440 - (440 * progress) / 100}
            strokeLinecap="round"
            className="text-primary transition-all duration-1000 ease-in-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold text-[#111111]">{progress}%</span>
        </div>
      </div>

      <div className="text-center space-y-4 max-w-xs">
        <h3 className="text-xl font-semibold text-[#111111] animate-pulse">
          {text}
        </h3>
        <p className="text-gray-500">Isso levará apenas alguns segundos.</p>
      </div>

      <div className="flex space-x-2">
        <div className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '200ms' }} />
        <div className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '400ms' }} />
      </div>
    </div>
  );
}
