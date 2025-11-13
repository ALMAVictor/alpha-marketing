import React from 'react';
import ScrollReveal from '../ScrollReveal';

const processSteps = [
  { n: "1", title: "Diagnóstico (O Raio-X)", description: "Primeiro, mergulhamos nos seus dados. Analisamos seu tráfego, funil e tecnologia. Entregamos um relatório completo dos gargalos e do potencial de crescimento." },
  { n: "2", title: "Plano de Ação (A Arquitetura)", description: "Desenhamos a arquitetura do sistema. Definimos as metas (KPIs) e o cronograma. Você sabe exatamente o que vamos fazer, por que vamos fazer e o que esperar." },
  { n: "3", title: "Construção & Implementação (A Execução)", description: "Aqui a engenharia encontra o marketing. Nossa equipe executa o plano, construindo os softwares e otimizando as campanhas. Sem atrasos, sem desculpas." },
  { n: "4", title: "Performance & Otimização (O Crescimento)", description: "Seu sistema está no ar, mas o trabalho não acabou. Monitoramos os dados em tempo real e otimizamos continuamente para garantir que os resultados não apenas apareçam, mas cresçam." }
];

export default function ProcessSection() {
  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-6">
        <ScrollReveal variant="up">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-montserrat font-bold text-4xl md:text-5xl tracking-tighter text-offBlack">
              O Processo ALPHA
            </h2>
            <p className="mt-6 text-lg md:text-xl text-gray-700 font-roboto">
              Clareza total, do início ao fim.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <ScrollReveal key={step.n} variant="up" delay={index * 100}>
              <div className="relative p-6 bg-white rounded-lg shadow-md border border-gray-100 hover-lift transition-all duration-300">
                <span className="absolute -top-4 -left-4 w-12 h-12 flex items-center justify-center bg-deepPurple text-white font-montserrat font-bold text-xl rounded-full transition-transform duration-300 hover:scale-110">
                  {step.n}
                </span>
                <h4 className="mt-8 font-montserrat font-semibold text-lg text-offBlack">
                  {step.title}
                </h4>
                <p className="mt-3 text-sm text-gray-700 font-roboto">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

