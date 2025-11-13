import React from 'react';
import { CheckCircle2, UserCheck, UserX } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

const forYou = [
  "Você já fatura, mas atingiu um platô e não sabe como crescer.",
  "Você investe em tráfego, mas sente que está 'rasgando dinheiro' com baixas conversões.",
  "Você valoriza tecnologia e entende que automação é o caminho para escalar.",
  "Você está cansado de relatórios de vaidade e quer um parceiro que fale a sua língua: faturamento."
];

const notForYou = [
  "Você está procurando 'mágica', resultados 'para ontem' ou o 'primeiro milagre'.",
  "Você busca o serviço mais barato do mercado.",
  "Você não está disposto a mergulhar nos dados e tomar decisões estratégicas.",
  "Você acredita que 'métricas de vaidade' (curtidas, seguidores) são mais importantes que ROI."
];

export default function QualificationSection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <ScrollReveal variant="up">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-montserrat font-bold text-4xl md:text-5xl tracking-tighter text-offBlack uppercase">
              A ALPHA não é para todos.
            </h2>
            <p className="mt-6 text-lg md:text-xl text-gray-700 font-roboto">
              Somos uma solução premium para negócios prontos para escalar.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Coluna "Para Você" */}
          <ScrollReveal variant="slide-in-left">
            <div className="bg-gray-50 border border-green-200 rounded-lg p-8 hover-lift transition-all duration-300">
              <h3 className="font-montserrat font-semibold text-2xl text-offBlack flex items-center">
                <UserCheck className="w-8 h-8 text-green-600 mr-3 transition-transform duration-300 hover:scale-110" />
                A ALPHA é para você se:
              </h3>
              <ul className="mt-6 space-y-4">
                {forYou.map((item, index) => (
                  <li key={index} className="flex items-start animate-fade-in-up" style={{ animationDelay: `${index * 50}ms`, opacity: 0, animationFillMode: 'forwards' }}>
                    <CheckCircle2 className="w-5 h-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Coluna "Não Para Você" */}
          <ScrollReveal variant="slide-in-right">
            <div className="bg-gray-50 border border-red-200 rounded-lg p-8 hover-lift transition-all duration-300">
              <h3 className="font-montserrat font-semibold text-2xl text-offBlack flex items-center">
                <UserX className="w-8 h-8 text-red-600 mr-3 transition-transform duration-300 hover:scale-110" />
                A ALPHA não é para você se:
              </h3>
              <ul className="mt-6 space-y-4">
                {notForYou.map((item, index) => (
                  <li key={index} className="flex items-start animate-fade-in-up" style={{ animationDelay: `${index * 50}ms`, opacity: 0, animationFillMode: 'forwards' }}>
                    <UserX className="w-5 h-5 text-red-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

