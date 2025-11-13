import React from 'react';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center bg-white overflow-hidden">
      {/* Detalhe de fundo animado */}
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-deepPurple/5 blur-[120px] animate-float" />
      
      <div className="container mx-auto px-6 py-24 md:py-32 z-10 text-center">
        <h1 className="font-montserrat font-bold text-5xl md:text-7xl lg:text-8xl text-offBlack tracking-tighter animate-fade-in-up">
          Pare de perder vendas.
          <br />
          <span className="text-deepPurple animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
            Comece a dominar.
          </span>
        </h1>
        
        <p className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-gray-700 font-roboto animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
          Nossas soluções de marketing e software corrigem os gargalos do seu negócio para gerar o único resultado que importa: faturamento.
        </p>
        
        <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}>
          <a
            href="#cta-final"
            className="bg-deepPurple text-white font-montserrat font-bold text-base md:text-lg px-10 py-5 rounded-lg shadow-xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
          >
            [ Receba seu Diagnóstico ALPHA ]
          </a>
        </div>
      </div>
    </section>
  );
}

