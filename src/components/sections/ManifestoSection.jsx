import React from 'react';
import ScrollReveal from '../ScrollReveal';

export default function ManifestoSection() {
  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <ScrollReveal variant="up">
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl tracking-tighter text-offBlack uppercase">
            Não somos (mais) uma agência.
          </h2>
        </ScrollReveal>
        
        <ScrollReveal variant="up" delay={100}>
          <h3 className="mt-4 font-montserrat text-2xl md:text-3xl text-deepPurple">
            Resultados não são mágicos. São projetados.
          </h3>
        </ScrollReveal>
        
        <ScrollReveal variant="up" delay={200}>
          <div className="mt-8 space-y-6 text-lg text-gray-800 font-roboto text-left md:text-center">
            <p>
              O mercado digital está saturado de promessas vazias. Agências vendem "pacotes de posts". Software houses vendem "linhas de código". A maioria falha em entregar o único resultado que importa: faturamento.
            </p>
            <p>
              Isso acontece porque eles tratam sintomas, não a causa.
            </p>
            <p className="font-semibold text-deepPurple">
              A ALPHA Marketing & Softwares nasceu de uma crença fundamental: dados, não "achismo". Performance, não esforço.
            </p>
            <p>
              Não estamos aqui para gerenciar suas redes sociais. Estamos aqui para identificar e corrigir os gargalos que estão impedindo seu crescimento.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

