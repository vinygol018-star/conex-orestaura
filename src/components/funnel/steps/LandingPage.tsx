
"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const { nextStep } = useQuiz();
  const bannerImage = PlaceHolderImages.find(img => img.id === 'banner-topo');

  return (
    <div className="flex-1 flex flex-col items-center justify-center space-y-2 py-6 text-center">
      {/* Imagem de Topo (Banner) */}
      <div className="w-full px-2 mb-8">
        <img 
          src={bannerImage?.imageUrl || "https://i.postimg.cc/L5NbHK25/Chat-GPT-Image-27-de-abr-de-2026-05-18-31.png"} 
          alt="Banner Principal"
          className="w-full h-auto object-contain"
          style={{ maxWidth: '480px', margin: '0 auto', display: 'block', borderRadius: '16px' }}
          data-ai-hint="marriage banner"
        />
      </div>

      {/* Título de Impacto - Estilo Fino e Menor conforme solicitado */}
      <h1 
        className="text-[#374151] uppercase tracking-tight leading-relaxed px-6"
        style={{ fontSize: '15px', fontWeight: '400', marginBottom: '32px' }}
      >
        RESPONDA AO <span className="font-bold text-[#111111]">TESTE GRATUITO</span> E DESCUBRA COMO SALVAR SEU CASAMENTO.
      </h1>

      {/* CTA Button */}
      <div className="w-full pt-4">
        <Button 
          onClick={nextStep}
          className="w-full py-8 text-base md:text-lg font-bold rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-xl uppercase px-4"
        >
          INICIAR TESTE GRÁTIS!
        </Button>
      </div>
    </div>
  );
}
