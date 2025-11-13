import React from 'react';
import { Star } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

const testimonials = [
  {
    quote: "A ALPHA corrigiu nosso funil de conversão B2B e dobrou nossas vendas em 6 meses. Finalmente um parceiro que entende tanto de tecnologia quanto de negócios.",
    name: "[Nome do Cliente]",
    title: "CEO, [Empresa Tech]"
  },
  {
    quote: "Estávamos estagnados. A equipe ALPHA reestruturou nossas campanhas e automatizou nosso CRM. O resultado foi um aumento de 40% no LTV em 90 dias.",
    name: "[Nome do Cliente]",
    title: "Fundador(a), [E-commerce]"
  }
];

export default function TestimonialSection() {
  return (
    <section className="py-20 md:py-32 bg-deepPurple text-white">
      <div className="container mx-auto px-6">
        <ScrollReveal variant="up">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-montserrat font-bold text-4xl md:text-5xl tracking-tighter">
              Onde outros veem complexidade, nós entregamos resultados.
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {testimonials.map((item, index) => (
            <ScrollReveal key={index} variant="scale" delay={index * 150}>
              <div className="bg-white/10 p-8 rounded-lg border border-white/20 backdrop-blur-sm hover-lift transition-all duration-300">
                <div className="flex text-yellow-400">
                  <Star className="transition-transform duration-300 hover:scale-125" />
                  <Star className="transition-transform duration-300 hover:scale-125" />
                  <Star className="transition-transform duration-300 hover:scale-125" />
                  <Star className="transition-transform duration-300 hover:scale-125" />
                  <Star className="transition-transform duration-300 hover:scale-125" />
                </div>
                <blockquote className="mt-6 text-xl font-roboto italic text-gray-100">
                  "{item.quote}"
                </blockquote>
                <p className="mt-6 font-montserrat font-semibold">
                  {item.name}
                </p>
                <p className="text-sm text-gray-300">{item.title}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

