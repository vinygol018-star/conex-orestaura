"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Star, ShieldCheck, Quote, BookOpen } from 'lucide-react';

export default function SalesPage() {
  const checkoutUrl = "#";

  return (
    <div className="flex-1 flex flex-col space-y-12 pb-20 -mx-6 px-6 bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Hero / Headline */}
      <section className="pt-10 space-y-6 text-center">
        <div className="inline-block px-4 py-1 bg-yellow-500 text-black font-bold text-xs rounded-full uppercase mb-4 tracking-tighter">
          Oferta Exclusiva e Vitalícia
        </div>
        <h1 className="font-headline font-black text-2xl md:text-3xl text-yellow-500 leading-tight uppercase animate-fade-in-up">
          🎉 Parabéns! Você ganhou 73% de DESCONTO nesta compra! 🎉
        </h1>
        
        <div className="bg-white/5 rounded-3xl p-8 space-y-6 border border-white/10 shadow-2xl">
          <div className="space-y-1">
            <span className="text-gray-400 line-through text-lg">De R$ 137,00</span>
            <div className="flex flex-col items-center">
              <span className="text-gray-400 text-sm">Por apenas</span>
              <span className="text-5xl font-black text-white">R$ 47</span>
            </div>
            <div className="text-yellow-500 font-bold text-xl mt-2">7x de R$ 6,04</div>
          </div>
          
          <Button 
            onClick={() => window.location.href = checkoutUrl}
            className="w-full py-8 text-lg font-black rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(179,18,47,0.4)] animate-pulse"
          >
            QUERO SALVAR MEU CASAMENTO AGORA MESMO!!!
          </Button>
        </div>
      </section>

      {/* Antes vs Depois */}
      <section className="space-y-6">
        <h2 className="text-center font-bold text-xl uppercase tracking-widest text-gray-400">Transformação Real</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-red-950/20 border border-red-500/20 rounded-2xl p-4 text-center">
            <div className="text-red-500 font-bold mb-2">ANTES</div>
            <p className="text-sm text-gray-300">Brigas, frieza, solidão e medo da separação.</p>
          </div>
          <div className="bg-green-950/20 border border-green-500/20 rounded-2xl p-4 text-center">
            <div className="text-green-500 font-bold mb-2">DEPOIS</div>
            <p className="text-sm text-gray-300">Paz, diálogo, intimidade e segurança emocional.</p>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="space-y-6">
        <h2 className="font-bold text-2xl border-l-4 border-primary pl-4">O que você vai aprender</h2>
        <div className="space-y-4">
          {[
            'O segredo para parar qualquer briga em 5 minutos',
            'Como fazer seu marido te priorizar novamente',
            'Restaurando a admiração e o desejo sexual',
            'Blindagem contra infidelidade e influências externas',
            'Como lidar com o silêncio e a frieza do parceiro'
          ].map((item, i) => (
            <div key={i} className="flex items-center space-x-4 bg-white/5 p-4 rounded-2xl border border-white/5">
              <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
              <span className="text-gray-200 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Prova Social */}
      <section className="space-y-6">
        <h2 className="text-center font-bold text-xl text-gray-400 uppercase tracking-widest">Quem já salvou o casamento</h2>
        <div className="space-y-4">
          {[
            { name: 'Ana Souza', text: 'Eu achei que era o fim, mas depois de aplicar os princípios, meu marido voltou a ser o homem por quem me apaixonei.' },
            { name: 'Ricardo & Carla', text: 'Nossa casa era um campo de guerra. Hoje temos paz e nossos filhos estão muito mais felizes.' }
          ].map((item, i) => (
            <div key={i} className="bg-white/5 rounded-3xl p-6 border border-white/5 relative">
              <Quote className="absolute top-4 right-4 text-primary/20" size={40} />
              <div className="flex space-x-1 mb-3">
                {[...Array(5)].map((_, j) => <Star key={j} size={14} className="fill-yellow-500 text-yellow-500" />)}
              </div>
              <p className="text-gray-300 italic mb-4">"{item.text}"</p>
              <div className="font-bold text-white">— {item.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Bônus */}
      <section className="space-y-6">
        <div className="bg-yellow-500 text-black font-black p-4 rounded-2xl text-center uppercase tracking-tighter mb-4">
          BÔNUS EXCLUSIVOS INCLUSOS
        </div>
        <div className="bg-white/5 border border-yellow-500/20 rounded-3xl p-6 flex items-center space-x-4">
          <BookOpen size={48} className="text-yellow-500 flex-shrink-0" />
          <div>
            <div className="font-bold text-yellow-500 uppercase text-xs">Bônus #1</div>
            <div className="text-lg font-bold">Guia: 30 Dias de Oração pelo Marido</div>
          </div>
        </div>
      </section>

      {/* Garantia */}
      <section className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center space-y-4">
        <ShieldCheck size={64} className="text-primary" />
        <h3 className="text-xl font-bold">Garantia Incondicional de 7 Dias</h3>
        <p className="text-gray-400">
          Se você não gostar do material ou sentir que não é para você, devolvemos 100% do seu dinheiro sem perguntas.
        </p>
      </section>

      {/* Versículo Bíblico */}
      <section className="text-center py-10 space-y-4">
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent w-full" />
        <p className="text-gray-400 italic font-medium px-4">
          "O que Deus ajuntou, não o separe o homem."
        </p>
        <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Mateus 19:6</span>
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent w-full" />
      </section>

      {/* Final CTA */}
      <section className="fixed bottom-0 left-0 w-full p-4 z-50 flex justify-center bg-black/80 backdrop-blur-md border-t border-white/10">
        <div className="w-full max-w-[480px]">
          <Button 
            onClick={() => window.location.href = checkoutUrl}
            className="w-full py-7 text-lg font-black rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-2xl uppercase"
          >
            EU QUERO MEU CASAMENTO RESTAURADO!
          </Button>
        </div>
      </section>
    </div>
  );
}
