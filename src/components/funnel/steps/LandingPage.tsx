
"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const { nextStep } = useQuiz();
  const guideImage = PlaceHolderImages.find(img => img.id === 'guia-21-passos');
  const bannerImage = PlaceHolderImages.find(img => img.id === 'banner-topo');

  return (
    <div className="flex-1 flex flex-col items-center justify-center space-y-2 py-6 text-center">
      {/* Imagem de Topo (Banner) */}
      <div className="w-full px-2 mb-6">
        <img 
          src={bannerImage?.imageUrl || "https://i.postimg.cc/L5NbHK25/Chat-GPT-Image-27-de-abr-de-2026-05-18-31.png"} 
          alt="Banner Principal"
          className="w-full h-auto object-contain"
          style={{ maxWidth: '480px', margin: '0 auto', display: 'block', borderRadius: '16px' }}
          data-ai-hint="marriage banner"
        />
      </div>

      {/* Novo Título de Impacto */}
      <h1 
        className="font-bold text-[#000000] leading-tight px-4 uppercase tracking-tight"
        style={{ fontSize: '22px', marginBottom: '20px' }}
      >
        DESCUBRA COMO SALVAR SEU CASAMENTO, RESPONDENDO AO TESTE
      </h1>

      {/* Imagem Central (Guia) */}
      <div className="w-full px-2" style={{ marginTop: '8px', marginBottom: '32px' }}>
        <img 
          src={guideImage?.imageUrl || "https://i.postimg.cc/Hkb2p1pp/Chat-GPT-Image-27-de-abr-de-2026-04-58-46.png"} 
          alt="Guia 21 Passos"
          className="w-full h-auto object-contain shadow-md"
          style={{ borderRadius: '12px' }}
          data-ai-hint="bible guide"
        />
      </div>

      {/* Texto inferior removido conforme solicitação */}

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
