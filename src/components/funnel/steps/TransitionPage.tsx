
"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function TransitionPage() {
  const { nextStep } = useQuiz();
  const guideImage = PlaceHolderImages.find(img => img.id === 'guia-21-passos');

  return (
    <div className="flex-1 flex flex-col items-center justify-center space-y-2 py-6 text-center">
      {/* Texto Superior */}
      <h2 
        className="font-semibold text-[#000000] leading-tight px-2"
        style={{ fontSize: '18px', marginBottom: '12px' }}
      >
        Para se tornar confiante e irresistível só é necessário esses 21 passos bíblicos
      </h2>

      {/* Imagem Central */}
      <div className="w-full px-2" style={{ marginTop: '16px', marginBottom: '16px' }}>
        <img 
          src={guideImage?.imageUrl || "https://i.postimg.cc/Hkb2p1pp/Chat-GPT-Image-27-de-abr-de-2026-04-58-46.png"} 
          alt="Guia 21 Passos"
          className="w-full h-auto object-contain shadow-md"
          style={{ borderRadius: '12px' }}
          data-ai-hint="bible guide"
        />
      </div>

      {/* Texto Inferior */}
      <p 
        className="text-[#333333] px-4 leading-relaxed"
        style={{ fontSize: '16px', marginTop: '12px', marginBottom: '24px' }}
      >
        Aprenda o PASSO A PASSO prático bíblico para se tornar a mulher sábia, confiante e irresistível e salvar seu casamento! - Provérbios 14:1
      </p>

      {/* CTA Button */}
      <div className="w-full pt-4">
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
