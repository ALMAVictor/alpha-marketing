import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function QuickDiagnosticForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    faturamento: '',
    investimentoTrafego: '',
    principalGargalo: '',
    setor: '',
    email: '',
    nome: ''
  });
  const [score, setScore] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calcularScore = () => {
    let pontos = 0;

    // Faturamento
    const fat = parseFloat(formData.faturamento) || 0;
    if (fat >= 100000) pontos += 30;
    else if (fat >= 50000) pontos += 20;
    else if (fat >= 10000) pontos += 10;

    // Investimento em tráfego
    const inv = parseFloat(formData.investimentoTrafego) || 0;
    if (inv >= 20000) pontos += 30;
    else if (inv >= 10000) pontos += 20;
    else if (inv >= 5000) pontos += 10;

    // Gargalo identificado
    if (formData.principalGargalo) pontos += 20;

    // Setor
    if (formData.setor) pontos += 20;

    setScore(pontos);
    setStep(4);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aqui você integraria com Calendly ou seu backend
    // Por enquanto, apenas redireciona
    window.open('https://calendly.com/seu-link-alpha', '_blank');
  };

  if (step === 4 && score !== null) {
    return (
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="bg-gray-50 rounded-xl shadow-lg p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-deepPurple rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
            
            <h2 className="font-montserrat font-bold text-3xl md:text-4xl text-offBlack mb-4">
              Seu Score ALPHA: {score}/100
            </h2>

            {score >= 70 ? (
              <div className="mb-8">
                <p className="text-lg text-gray-700 font-roboto mb-6">
                  <strong className="text-deepPurple">Excelente!</strong> Seu negócio está pronto para escalar com a ALPHA.
                </p>
                <p className="text-gray-600 font-roboto">
                  Você já tem uma base sólida. Com nossos sistemas de otimização, podemos acelerar seu crescimento de forma previsível e mensurável.
                </p>
              </div>
            ) : score >= 50 ? (
              <div className="mb-8">
                <p className="text-lg text-gray-700 font-roboto mb-6">
                  <strong className="text-deepPurple">Bom potencial!</strong> Há oportunidades claras de otimização.
                </p>
                <p className="text-gray-600 font-roboto">
                  Identificamos gargalos que estão limitando seu crescimento. Vamos corrigi-los com sistemas, não apenas campanhas.
                </p>
              </div>
            ) : (
              <div className="mb-8">
                <p className="text-lg text-gray-700 font-roboto mb-6">
                  <strong className="text-deepPurple">Há trabalho a fazer.</strong> Mas isso é uma oportunidade.
                </p>
                <p className="text-gray-600 font-roboto">
                  Seu negócio está em um momento crítico. A ALPHA pode ajudar a estruturar os sistemas certos desde o início.
                </p>
              </div>
            )}

            <div className="bg-deepPurple text-white p-8 rounded-lg mb-6">
              <h3 className="font-montserrat font-bold text-xl mb-4">
                Próximo Passo: Diagnóstico Completo ALPHA
              </h3>
              <p className="font-roboto mb-6">
                Vamos analisar seus dados em profundidade e mostrar, com números, onde está o dinheiro que você está deixando na mesa.
              </p>
              <button
                onClick={handleSubmit}
                className="bg-white text-deepPurple font-montserrat font-bold text-lg px-8 py-4 rounded-lg shadow-xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 inline-flex items-center"
              >
                Agendar Diagnóstico Completo
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>

            <button
              onClick={() => {
                setStep(1);
                setScore(null);
                setFormData({
                  faturamento: '',
                  investimentoTrafego: '',
                  principalGargalo: '',
                  setor: '',
                  email: '',
                  nome: ''
                });
              }}
              className="text-deepPurple font-montserrat font-semibold hover:underline"
            >
              Fazer novamente
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl tracking-tighter text-offBlack">
            Diagnóstico Rápido ALPHA
          </h2>
          <p className="mt-6 text-lg md:text-xl text-gray-700 font-roboto">
            Responda 5 perguntas e descubra seu potencial de crescimento em 2 minutos.
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl shadow-lg p-8 md:p-12">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm font-montserrat font-semibold text-gray-600 mb-2">
              <span>Pergunta {step} de 3</span>
              <span>{Math.round((step / 3) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-deepPurple h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-montserrat font-semibold text-offBlack mb-3">
                  1. Qual é o faturamento mensal atual do seu negócio?
                </label>
                <select
                  value={formData.faturamento}
                  onChange={(e) => handleInputChange('faturamento', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deepPurple focus:border-transparent font-roboto"
                >
                  <option value="">Selecione uma opção</option>
                  <option value="5000">Menos de R$ 10.000/mês</option>
                  <option value="25000">R$ 10.000 - R$ 50.000/mês</option>
                  <option value="75000">R$ 50.000 - R$ 100.000/mês</option>
                  <option value="150000">R$ 100.000 - R$ 500.000/mês</option>
                  <option value="750000">Mais de R$ 500.000/mês</option>
                </select>
              </div>
              <button
                onClick={() => formData.faturamento && setStep(2)}
                disabled={!formData.faturamento}
                className="w-full bg-deepPurple text-white font-montserrat font-bold text-lg px-8 py-4 rounded-lg shadow-xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
              >
                Próxima Pergunta
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-montserrat font-semibold text-offBlack mb-3">
                  2. Quanto você investe mensalmente em tráfego pago (Google Ads, Meta Ads, etc.)?
                </label>
                <select
                  value={formData.investimentoTrafego}
                  onChange={(e) => handleInputChange('investimentoTrafego', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deepPurple focus:border-transparent font-roboto"
                >
                  <option value="">Selecione uma opção</option>
                  <option value="2000">Menos de R$ 5.000/mês</option>
                  <option value="7500">R$ 5.000 - R$ 10.000/mês</option>
                  <option value="15000">R$ 10.000 - R$ 20.000/mês</option>
                  <option value="30000">R$ 20.000 - R$ 50.000/mês</option>
                  <option value="75000">Mais de R$ 50.000/mês</option>
                </select>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-200 text-offBlack font-montserrat font-semibold text-lg px-8 py-4 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Voltar
                </button>
                <button
                  onClick={() => formData.investimentoTrafego && setStep(3)}
                  disabled={!formData.investimentoTrafego}
                  className="flex-1 bg-deepPurple text-white font-montserrat font-bold text-lg px-8 py-4 rounded-lg shadow-xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
                >
                  Próxima Pergunta
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-montserrat font-semibold text-offBlack mb-3">
                  3. Qual é o principal gargalo que está impedindo seu crescimento?
                </label>
                <select
                  value={formData.principalGargalo}
                  onChange={(e) => handleInputChange('principalGargalo', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deepPurple focus:border-transparent font-roboto mb-4"
                >
                  <option value="">Selecione uma opção</option>
                  <option value="conversao">Baixa taxa de conversão (muito tráfego, poucas vendas)</option>
                  <option value="custo">Custo de aquisição muito alto</option>
                  <option value="retencao">Dificuldade em reter clientes</option>
                  <option value="automatizacao">Processos manuais que limitam escalabilidade</option>
                  <option value="dados">Falta de visibilidade sobre o que realmente funciona</option>
                </select>
              </div>
              <div>
                <label className="block text-lg font-montserrat font-semibold text-offBlack mb-3">
                  Setor do seu negócio (opcional)
                </label>
                <select
                  value={formData.setor}
                  onChange={(e) => handleInputChange('setor', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deepPurple focus:border-transparent font-roboto"
                >
                  <option value="">Selecione uma opção</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="saas">SaaS / Software</option>
                  <option value="b2b">Serviços B2B</option>
                  <option value="educacao">Educação / Cursos</option>
                  <option value="saude">Saúde / Bem-estar</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 bg-gray-200 text-offBlack font-montserrat font-semibold text-lg px-8 py-4 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Voltar
                </button>
                <button
                  onClick={calcularScore}
                  disabled={!formData.principalGargalo}
                  className="flex-1 bg-deepPurple text-white font-montserrat font-bold text-lg px-8 py-4 rounded-lg shadow-xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Ver Meu Score ALPHA
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

