import React, { useState } from 'react';
import { TrendingUp, AlertCircle } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

export default function ROICalculator() {
  const [investimento, setInvestimento] = useState('');
  const [taxaConversao, setTaxaConversao] = useState('');
  const [ticketMedio, setTicketMedio] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularROI = () => {
    const inv = parseFloat(investimento) || 0;
    const taxa = parseFloat(taxaConversao) || 0;
    const ticket = parseFloat(ticketMedio) || 0;

    if (inv <= 0 || taxa <= 0 || ticket <= 0) {
      return;
    }

    // Cálculo simplificado
    const visitas = inv / 2; // Assumindo CPC médio de R$ 2
    const conversoes = (visitas * taxa) / 100;
    const receitaAtual = conversoes * ticket;
    const lucroAtual = receitaAtual - inv;

    // Cenário otimizado (assumindo melhoria de 2.5x na conversão)
    const taxaOtimizada = taxa * 2.5;
    const conversoesOtimizadas = (visitas * taxaOtimizada) / 100;
    const receitaOtimizada = conversoesOtimizadas * ticket;
    const lucroOtimizado = receitaOtimizada - inv;

    const dinheiroPerdido = lucroOtimizado - lucroAtual;
    const melhoriaPercentual = ((lucroOtimizado - lucroAtual) / Math.abs(lucroAtual)) * 100;

    setResultado({
      receitaAtual,
      lucroAtual,
      receitaOtimizada,
      lucroOtimizado,
      dinheiroPerdido,
      melhoriaPercentual,
      conversoes,
      conversoesOtimizadas
    });
  };

  const formatarMoeda = (valor) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  };

  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <ScrollReveal variant="up">
          <div className="text-center mb-12">
            <h2 className="font-montserrat font-bold text-4xl md:text-5xl tracking-tighter text-offBlack">
              Quanto Dinheiro Você Está Deixando na Mesa?
            </h2>
            <p className="mt-6 text-lg md:text-xl text-gray-700 font-roboto">
              Calcule o potencial de crescimento do seu negócio com dados reais.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="scale" delay={200}>
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 hover-glow transition-all duration-300">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-sm font-montserrat font-semibold text-offBlack mb-2">
                Investimento Mensal em Tráfego (R$)
              </label>
              <input
                type="number"
                value={investimento}
                onChange={(e) => setInvestimento(e.target.value)}
                placeholder="Ex: 10000"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deepPurple focus:border-transparent font-roboto"
              />
            </div>

            <div>
              <label className="block text-sm font-montserrat font-semibold text-offBlack mb-2">
                Taxa de Conversão Atual (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={taxaConversao}
                onChange={(e) => setTaxaConversao(e.target.value)}
                placeholder="Ex: 2.5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deepPurple focus:border-transparent font-roboto"
              />
            </div>

            <div>
              <label className="block text-sm font-montserrat font-semibold text-offBlack mb-2">
                Ticket Médio (R$)
              </label>
              <input
                type="number"
                value={ticketMedio}
                onChange={(e) => setTicketMedio(e.target.value)}
                placeholder="Ex: 500"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deepPurple focus:border-transparent font-roboto"
              />
            </div>
          </div>

          <button
            onClick={calcularROI}
            className="w-full bg-deepPurple text-white font-montserrat font-bold text-lg px-8 py-4 rounded-lg shadow-xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
          >
            Calcular Potencial de Crescimento
          </button>

          {resultado && (
            <div className="mt-12 space-y-6 animate-fade-in-up">
              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded">
                <div className="flex items-start">
                  <AlertCircle className="w-6 h-6 text-red-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-montserrat font-bold text-xl text-red-900 mb-2">
                      Você está perdendo {formatarMoeda(resultado.dinheiroPerdido)} por mês
                    </h3>
                    <p className="text-red-800 font-roboto">
                      Com otimização do seu funil, você poderia estar gerando{' '}
                      <strong>{formatarMoeda(resultado.lucroOtimizado)}</strong> em vez de{' '}
                      <strong>{formatarMoeda(resultado.lucroAtual)}</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h4 className="font-montserrat font-semibold text-sm text-gray-600 uppercase tracking-wide mb-3">
                    Situação Atual
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-roboto text-gray-700">Conversões/mês:</span>
                      <span className="font-montserrat font-semibold">{Math.round(resultado.conversoes)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-roboto text-gray-700">Receita:</span>
                      <span className="font-montserrat font-semibold">{formatarMoeda(resultado.receitaAtual)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-roboto text-gray-700">Lucro:</span>
                      <span className="font-montserrat font-semibold text-red-600">{formatarMoeda(resultado.lucroAtual)}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <h4 className="font-montserrat font-semibold text-sm text-green-800 uppercase tracking-wide mb-3 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Com Otimização ALPHA
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-roboto text-green-800">Conversões/mês:</span>
                      <span className="font-montserrat font-semibold text-green-900">{Math.round(resultado.conversoesOtimizadas)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-roboto text-green-800">Receita:</span>
                      <span className="font-montserrat font-semibold text-green-900">{formatarMoeda(resultado.receitaOtimizada)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-roboto text-green-800">Lucro:</span>
                      <span className="font-montserrat font-semibold text-green-900">{formatarMoeda(resultado.lucroOtimizado)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-deepPurple text-white p-8 rounded-lg text-center">
                <h3 className="font-montserrat font-bold text-2xl mb-4">
                  Potencial de Melhoria: +{resultado.melhoriaPercentual.toFixed(0)}%
                </h3>
                <p className="font-roboto text-lg mb-6">
                  Quer saber como alcançar esses resultados? Receba seu Diagnóstico ALPHA gratuito.
                </p>
                <a
                  href="#cta-final"
                  className="inline-block bg-white text-deepPurple font-montserrat font-bold text-lg px-8 py-4 rounded-lg shadow-xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
                >
                  Receba seu Diagnóstico ALPHA
                </a>
              </div>
            </div>
          )}

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 font-roboto">
              * Cálculo baseado em otimização média de funil. Resultados reais podem variar.
            </p>
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

