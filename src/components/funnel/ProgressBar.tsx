"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';

export default function ProgressBar() {
  const { step, totalSteps } = useQuiz();
  // We calculate progress based on quiz steps (1 to totalSteps-2)
  // Step 0 is landing, step 11 is sales.
  const percentage = Math.max(0, Math.min(100, (step / (totalSteps - 1)) * 100));

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center bg-white border-b border-border h-2">
      <div className="w-full max-w-[480px] h-full bg-gray-100 overflow-hidden">
        <div 
          className="h-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
