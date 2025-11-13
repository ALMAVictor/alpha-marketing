import React from 'react';
import { Target, Code, Database } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

const solutions = [
  {
    icon: Target,
    title: "1. Sistemas de Aquisição & Conversão",
    description: "Paramos de 'queimar dinheiro' em tráfego. Analisamos seus dados, otimizamos seu funil e implementamos campanhas de performance (Google, Meta) focadas obsessivamente em Custo por Aquisição (CPA) e Retorno Sobre Investimento (ROI)."
  },
  {
    icon: Code,
    title: "2. Software & Automação Sob Demanda",
    description: "Onde o mercado usa ferramentas genéricas, nós construímos a solução. Desenvolvemos landing pages de alta velocidade, dashboards de BI, ou automações customizadas que conectam seus sistemas e eliminam trabalho manual. É a sua vantagem competitiva."
  },
  {
    icon: Database,
    title: "3. Sistemas de Retenção & LTV",
    description: "Conquistar um novo cliente é caro. Manter um é lucrativo. Implementamos sistemas de CRM e automação de e-mail marketing que aumentam o Life-Time Value (LTV) e transformam clientes em fãs."
  }
];

export default function SolutionSection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <ScrollReveal variant="up">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-montserrat font-bold text-4xl md:text-5xl tracking-tighter text-offBlack">
              Sistemas. Não Serviços.
            </h2>
            <p className="mt-6 text-lg md:text-xl text-gray-700 font-roboto">
              Não vendemos horas de trabalho ou pacotes de posts. Nós analisamos seu negócio e construímos **ativos** que trabalham para você 24/7.
            </p>
          </div>
        </ScrollReveal>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {solutions.map((item, index) => (
            <ScrollReveal key={item.title} variant="scale" delay={index * 100}>
              <div className="bg-gray-50 rounded-xl p-8 shadow-lg border border-gray-100 hover-lift transition-all duration-300">
                <item.icon className="w-12 h-12 text-deepPurple transition-transform duration-300 hover:scale-110" strokeWidth={2.5} />
                <h4 className="mt-6 font-montserrat font-semibold text-xl text-offBlack">
                  {item.title}
                </h4>
                <p className="mt-4 text-base text-gray-700 font-roboto">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

