import React from 'react';
import ScrollReveal from '../ScrollReveal';

export default function FinalCTASection() {
  return (
    <section id="cta-final" className="py-24 md:py-40 bg-white">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <ScrollReveal variant="up">
          <h2 className="font-montserrat font-bold text-4xl md:text-6xl tracking-tighter text-offBlack">
            Cansado de promessas.
            <br />
            Pronto para performance?
          </h2>
        </ScrollReveal>
        
        <ScrollReveal variant="up" delay={150}>
          <p className="mt-8 text-lg md:text-xl text-gray-700 font-roboto">
            O primeiro passo é o **Diagnóstico ALPHA**.
            <br /><br />
            Vamos analisar seu negócio e mostrar, com dados, onde está o dinheiro que você está deixando na mesa. Sem compromisso, sem jargões. Apenas a verdade sobre o que está impedindo seu crescimento.
          </p>
        </ScrollReveal>
        
        <ScrollReveal variant="scale" delay={300}>
          <div className="mt-12">
            <a
              href="https://calendly.com/seu-link-alpha"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-deepPurple text-white font-montserrat font-bold text-base md:text-lg px-10 py-5 rounded-lg shadow-xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl inline-block animate-pulse-slow"
            >
              [ Receba seu Diagnóstico ALPHA ]
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

