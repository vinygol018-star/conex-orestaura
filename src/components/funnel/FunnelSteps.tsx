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
  const { step, totalSteps } = useQuiz();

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
        options={["Já tentei conversar, mas não melhorou", "Já tenteim procurar ajuda e aconselhamento", "Nunca tentamos nada, ele não da brechas", "Não sei mais o que fazer"]} 
      />;
      case 5: return <ContentPage imageUrl="https://i.postimg.cc/436wfkQ0/Modele-essa-imagem-202604270518.jpg" />;
      case 6: return <MultiSelectPage 
        question="Como você descreveria seu casamento hoje?"
        options={[
          "Falta diálogo",
          "Há frieza e distanciamento, especialmente do seu marido",
          "Dúvidas sobre a fidelidade do cônjuge",
          "Sentimento que ele não me prioriza",
          "Sinto que estou enfrentando tudo sozinha, sem apoio",
          "Temos dificuldades em resolver os conflitos que surgem",
          "Ele não me escuta"
        ]}
      />;
      case 7: return <QuestionPage 
        question="Algum de vocês já pensou em desistir do casamento?" 
        options={["Sim, isso é muito triste", "Sim, mas ainda quero lutar por ele", "Não, mas às vezes me sinto desanimada", "Não, nosso casamento está firmado na Rocha!"]} 
      />;
      case 8: return <QuestionPage 
        question="Como está a comunicação entre vocês?" 
        options={["Conversamos apenas o necessário", "Tentamos conversar, mas sempre acaba em discussão", "Praticamente não nos falamos mais", "Ainda conseguimos conversar"]} 
      />;
      case 9: return <MultiSelectPage 
        question="Como você descreveria seu casamento hoje?" 
        subtitle="Selecione quantas opções forem necessárias!"
        options={[
          "Falta diálogo",
          "Há frieza e distanciamento, especialmente do seu marido",
          "Dúvidas sobre a fidelidade do cônjuge",
          "Sentimento que ele não me prioriza",
          "Sinto que estou enfrentando tudo sozinha, sem apoio",
          "Temos dificuldades em resolver os conflitos que surgem",
          "Ele não me escuta"
        ]}
        cta="Continuar"
      />;
      case 10: return <ContentPage 
        headline="Estes problemas podem levar qualquer casamento ao adultério e divórcio..."
        text="Estudos mostram que até 65% dos homens e 55% das mulheres já foram infiéis, e a desconexão conjugal cresce, especialmente em casamentos com menos de cinco anos. Priorizar Deus e fortalecer o relacionamento são essenciais para evitar essas estatísticas."
        cta="Continuar"
        imageUrl="https://i.postimg.cc/FHL780jn/Modele-essa-imagem-202604270532.jpg"
      />;
      case 11: return <QuestionPage 
        question="Ele ameaça sair de casa, ou de fato, já saiu?" 
        options={["Não, mas já percebi esse desejo nele", "Não", "Já sim, e isso me deixa desesperada"]} 
      />;
      case 12: return <QuestionPage 
        question="Houve traição ou desconfiança por alguma das partes?" 
        options={["Que eu saiba não, mas não ponho a mão no fogo por ninguém", "Tenho certeza que não, ele não faria isso", "Eu já cometi adultério", "Ele já me traiu"]} 
      />;
      case 13: return <QuestionPage 
        question="Você percebe alguma perspectiva de melhora daqui para frente?" 
        options={["Não, tenho medo do futuro incerto", "Simplesmente não sei o que fazer", "Acho que preciso melhorar como mulher", "Sei que nada é impossível e que tudo vai melhorar"]} 
      />;
      case 14: return <ContentPage 
        headline="⏳ Quanto mais o tempo passa, mais difícil fica..."
        text="Cada dia sem resolver os conflitos é um tijolo a mais no muro que separa vocês. A mágoa cresce, a comunicação enfraquece e o coração se endurece. Se não enfrentarem isso agora, pode ser tarde demais. Não deixem o amor de vocês virar apenas lembrança—lutem por ele hoje! ❤️"
        cta="PRECISO RESOLVER ISSO AGORA!"
        imageUrl="https://i.postimg.cc/Vk63kF7G/modele-essa-imagem-202604270537.jpg"
        imagePlacement="bottom"
      />;
      case 15: return <MultiSelectPage 
        question="Qual aspectou você gostaria de trabalhar no seu casamento?" 
        subtitle="Precisamos preparar o plano de ação ideal para o seu caso."
        options={[
          "Gostaria que meu marido me priorizasse e cuidasse de mim",
          "Quero que ele sinta mais saudades de mim",
          "Quero uma comunicação leve, clara e honesta",
          "Quero renovar a confiança um no outro",
          "Apoio incondicional do meu marido",
          "Sinto que estou enfrentando tudo sozinha, sem apoio",
          "Dificuldades em resolver os conflitos que surgem",
          "Ele não me escuta",
          "Quero que ele coloque o relacionamento em primeiro lugar",
          "União baseada nos princípios de Deus",
          "Atmosfera de paz, livre de rancores",
          "Não ter medo de ser abandonada por ele"
        ]}
        cta="QUERO MEU CASAMENTO RESTAURADO POR DEUS!"
      />;
      case 16: return <QuestionPage 
        question="Você sabia que existe um Guia Prático dentro da bíblia junto com o poder da oração que pode restaurar o seu casamento em alguns dias?" 
        subtitle="Mesmo que ele esteja desgastado e próximo do divórcio..."
        options={["Não sabia, mas preciso muito disso", "Sim, e quero seguir esses princípios", "Já ouvi falar, mas não sei como aplicar"]} 
      />;
      case 17: return <QuestionPage 
        question="O que você considera mais importante no seu material prático?" 
        subtitle="Seja sincera, estamos preparando algo que pode mudar seu casamento."
        options={["Que seja prático e simples de fazer", "Que esteja de acordo com princípios bíblicos", "Que restaure o meu casamento e deixe ele blindado", "Que não seja caro"]} 
      />;
      case 18: return <LoadingPage progress={88} text="Analisando... Estamos analisando suas respostas..." />;
      case 19: return <ResultPage />;
      
      case 20: return <QuestionPage 
        question="Você está disposta e 100% comprometida em aplicar o guia prático para se tornar a mulher sábia de provérbios e edificar o seu lar?" 
        options={[
          "Sim, se essa é a vontade de Deus pra mim!",
          "Eu sei que é o que eu preciso fazer agora!",
          "Vou fazer o que for preciso pelo meu casamento!",
          "Não sei, mas preciso tentar!"
        ]} 
      />;
      case 21: return <QuestionPage 
        question="Você prefere aprender como melhorar seu relacionamento com vídeos, áudios ou leitura?" 
        options={[
          "Áudio/Vídeo",
          "Leituras práticas",
          "Os dois"
        ]} 
      />;
      case 22: return <QuestionPage 
        question="Você acredita que se tornando uma mulher mais confiante e segura irá conseguir edificar o seu lar?" 
        subtitle="&quot;A mulher sábia edifica o lar&quot; é um versículo bíblico de Provérbios 14:1."
        options={[
          "Sim, preciso melhorar minha autoestima e confiança para mudar meu casamento",
          "Mesmo meu marido sendo difícil, pra Deus tudo é possível",
          "Sim, eu CREIO",
          "Não sei, mas preciso tentar!"
        ]} 
      />;

      case 23: return <TransitionPage />;
      case 24: return <LoadingPage progress={90} text="Preparando... Estamos preparando seu guia exclusivo..." />;
      case 25: return <SalesPage />;
      default: return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-[480px] min-h-screen relative flex flex-col">
        {step > 0 && step < totalSteps - 1 && <ProgressBar />}
        <main className="flex-1 flex flex-col p-6 pt-12 animate-fade-in-up">
          {renderStep()}
        </main>
        <footer className="py-8 text-center text-gray-400 text-sm font-medium tracking-wide">
          Feito com o XQuiz
        </footer>
      </div>
    </div>
  );
}
