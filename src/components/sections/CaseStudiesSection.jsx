import React from 'react';
import { TrendingUp, DollarSign, Users, Zap } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

const caseStudies = [
  {
    id: 1,
    setor: 'E-commerce de Moda',
    desafio: 'Alto investimento em tráfego com baixa conversão',
    solucao: 'Otimização de funil + Automação de remarketing',
    resultados: {
      investimento: { antes: 50000, depois: 45000 },
      conversao: { antes: 1.2, depois: 3.8 },
      receita: { antes: 180000, depois: 513000 },
      tempo: '4 meses'
    },
    icon: TrendingUp,
    color: 'purple'
  },
  {
    id: 2,
    setor: 'SaaS B2B',
    desafio: 'CAC alto e baixa retenção de clientes',
    solucao: 'Sistema de onboarding automatizado + CRM customizado',
    resultados: {
      cac: { antes: 850, depois: 520 },
      ltv: { antes: 2500, depois: 4200 },
      retencao: { antes: 45, depois: 72 },
      tempo: '6 meses'
    },
    icon: Users,
    color: 'blue'
  },
  {
    id: 3,
    setor: 'Serviços Profissionais',
    desafio: 'Processos manuais limitando crescimento',
    solucao: 'Dashboard de BI + Automação de follow-up',
    resultados: {
      vendas: { antes: 12, depois: 28 },
      tempoProcesso: { antes: 5, depois: 1.5 },
      receita: { antes: 120000, depois: 280000 },
      tempo: '3 meses'
    },
    icon: Zap,
    color: 'green'
  }
];

export default function CaseStudiesSection() {
  const formatarMoeda = (valor) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(valor);
  };

  const formatarPercentual = (valor) => {
    return `${valor}%`;
  };

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <ScrollReveal variant="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-montserrat font-bold text-4xl md:text-5xl tracking-tighter text-offBlack">
              Resultados Reais. Dados Reais.
            </h2>
            <p className="mt-6 text-lg md:text-xl text-gray-700 font-roboto">
              Não promessas. Apenas números que importam: faturamento.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((caseStudy, index) => {
            const Icon = caseStudy.icon;
            const colorClasses = {
              purple: 'bg-purple-100 text-purple-700 border-purple-200',
              blue: 'bg-blue-100 text-blue-700 border-blue-200',
              green: 'bg-green-100 text-green-700 border-green-200'
            };

            return (
              <ScrollReveal key={caseStudy.id} variant="scale" delay={index * 150}>
                <div
                  className="bg-gray-50 rounded-xl p-8 shadow-lg border border-gray-100 hover-lift transition-all duration-300"
                >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${colorClasses[caseStudy.color]}`}>
                  <Icon className="w-6 h-6" />
                </div>

                <div className="mb-4">
                  <span className="text-xs font-montserrat font-semibold text-deepPurple uppercase tracking-wide">
                    {caseStudy.setor}
                  </span>
                </div>

                <h3 className="font-montserrat font-bold text-xl text-offBlack mb-3">
                  {caseStudy.desafio}
                </h3>

                <p className="text-sm text-gray-600 font-roboto mb-6">
                  <strong>Solução:</strong> {caseStudy.solucao}
                </p>

                <div className="space-y-4 border-t border-gray-200 pt-6">
                  {Object.entries(caseStudy.resultados).map(([key, value]) => {
                    if (key === 'tempo') return null;
                    
                    const antes = value.antes;
                    const depois = value.depois;
                    const melhoria = ((depois - antes) / antes) * 100;
                    const isPercent = typeof antes === 'number' && antes <= 100 && depois <= 100;
                    const isMoeda = key.includes('receita') || key.includes('investimento') || key.includes('cac') || key.includes('ltv');

                    return (
                      <div key={key} className="flex justify-between items-center">
                        <span className="text-sm font-roboto text-gray-600 capitalize">
                          {key === 'conversao' ? 'Taxa de Conversão' :
                           key === 'cac' ? 'CAC' :
                           key === 'ltv' ? 'LTV' :
                           key === 'retencao' ? 'Retenção' :
                           key === 'vendas' ? 'Vendas/mês' :
                           key === 'tempoProcesso' ? 'Tempo (dias)' :
                           key}
                        </span>
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-roboto text-gray-500 line-through">
                              {isMoeda ? formatarMoeda(antes) : isPercent ? formatarPercentual(antes) : antes}
                            </span>
                            <span className="text-sm font-montserrat font-bold text-green-600">
                              {isMoeda ? formatarMoeda(depois) : isPercent ? formatarPercentual(depois) : depois}
                            </span>
                          </div>
                          <span className="text-xs font-montserrat font-semibold text-green-600">
                            +{melhoria.toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-roboto text-gray-600">Tempo para resultado</span>
                      <span className="text-sm font-montserrat font-semibold text-deepPurple">
                        {caseStudy.resultados.tempo}
                      </span>
                    </div>
                  </div>
                </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 font-roboto mb-6">
            * Dados agregados e anonimizados. Resultados podem variar.
          </p>
          <a
            href="#cta-final"
            className="inline-block bg-deepPurple text-white font-montserrat font-bold text-lg px-8 py-4 rounded-lg shadow-xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
          >
            Quero Resultados Como Estes
          </a>
        </div>
      </div>
    </section>
  );
}

