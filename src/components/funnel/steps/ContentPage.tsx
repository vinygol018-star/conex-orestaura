"use client";

import React from 'react';
import { useQuiz } from '@/context/QuizContext';
import { Button } from '@/components/ui/button';

interface ContentPageProps {
  headline?: string;
  text?: string;
  cta?: string;
  imageUrl?: string;
  imagePlacement?: 'middle' | 'bottom';
}

export default function ContentPage({ 
  headline, 
  text, 
  cta = "Continuar", 
  imageUrl,
  imagePlacement = 'middle'
}: ContentPageProps) {
  const { nextStep } = useQuiz();

  const renderTextContent = () => {
    // Caso padrão (sem texto personalizado passado por prop)
    if (!text) {
      return (
        <>
          <p>
            <span className="font-bold">Muitos casamentos enfrentam crises profundas</span>, e as soluções comuns que tentamos <span className="font-bold">nem sempre trazem resultados</span>…
          </p>

          {imageUrl && (
            <div className="w-full py-4">
              <img 
                src={imageUrl} 
                alt="Conteúdo Visual"
                className="w-full h-auto object-cover rounded-2xl shadow-md"
                style={{ maxWidth: '420px', margin: '0 auto', display: 'block' }}
                data-ai-hint="marriage crisis"
              />
            </div>
          )}

          <p>
            A maioria das pessoas <span className="font-bold">não percebe os sinais da crise</span> até que seja tarde demais. Mas se você está aqui, isso significa que <span className="font-bold">ainda há tempo para mudar!</span> <span className="font-bold">Não se reconciliar pode causar traumas nos filhos para o resto da vida deles</span>, e inclusive <span className="font-bold">criar crenças sobre relacionamentos</span>, fazendo com que tenham <span className="font-bold">relacionamentos conturbados também</span>.
          </p>
        </>
      );
    }

    // Caso com imagem no final
    if (imageUrl && imagePlacement === 'bottom') {
      return (
        <>
          <p>{text}</p>
          <div className="w-full py-4">
            <img 
              src={imageUrl} 
              alt="Conteúdo Visual"
              className="w-full h-auto object-cover rounded-2xl shadow-md"
              style={{ maxWidth: '420px', margin: '0 auto', display: 'block' }}
              data-ai-hint="marriage content"
            />
          </div>
        </>
      );
    }

    // Caso com imagem no meio (padrão para texto personalizado)
    if (imageUrl) {
      const parts = text.split('. ');
      if (parts.length > 1) {
        return (
          <>
            <p>{parts[0]}.</p>
            <div className="w-full py-4">
              <img 
                src={imageUrl} 
                alt="Conteúdo Visual"
                className="w-full h-auto object-cover rounded-2xl shadow-md"
                style={{ maxWidth: '420px', margin: '0 auto', display: 'block' }}
                data-ai-hint="marriage content"
              />
            </div>
            <p>{parts.slice(1).join('. ')}</p>
          </>
        );
      }
    }

    // Caso sem imagem ou com texto curto
    return <p>{text}</p>;
  };

  return (
    <div className="flex-1 flex flex-col space-y-8 pt-6 pb-10">
      {headline && (
        <div className="bg-red-50 p-8 rounded-3xl border border-red-100 flex flex-col items-center text-center space-y-4 shadow-sm">
          <h2 className="font-headline font-bold text-[#111111] leading-tight text-2xl">
            {headline}
          </h2>
        </div>
      )}

      <div className="space-y-6 text-[#444444] text-lg leading-relaxed px-2 text-center">
        {renderTextContent()}
      </div>

      <div className="pt-6">
        <Button 
          onClick={nextStep}
          className="w-full py-7 text-lg font-bold rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-lg uppercase"
        >
          {cta}
        </Button>
      </div>
    </div>
  );
}
