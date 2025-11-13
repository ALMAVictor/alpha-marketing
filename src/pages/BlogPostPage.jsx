import React from 'react';
import { useParams, Link } from 'react-router-dom';

// Exemplo de dados - você pode substituir por uma API ou CMS
const blogPosts = {
  'como-aumentar-conversoes-com-dados': {
    title: 'Como Aumentar Conversões Usando Dados, Não "Achismo"',
    date: '2024-01-15',
    category: 'Marketing',
    content: `
      <p>O marketing digital está cheio de "achismos". Mas resultados reais vêm de dados.</p>
      
      <h2>Por que Dados Importam</h2>
      <p>Quando você analisa seus dados de tráfego, funil e conversões, você identifica gargalos reais, não suposições.</p>
      
      <h2>Como Começar</h2>
      <p>1. Configure tracking adequado (Google Analytics, pixels, etc.)</p>
      <p>2. Analise seu funil completo</p>
      <p>3. Identifique onde está perdendo conversões</p>
      <p>4. Teste e otimize baseado em dados</p>
      
      <p>Resultados não são mágicos. São projetados.</p>
    `
  },
  'automatizacao-que-gera-resultados': {
    title: 'Automação que Gera Resultados: O Guia Completo',
    date: '2024-01-10',
    category: 'Automação',
    content: `
      <p>Nem toda automação vale a pena. Foque nas que geram ROI real.</p>
      
      <h2>Onde Automatizar Primeiro</h2>
      <p>Comece pelos processos que:</p>
      <ul>
        <li>Consomem mais tempo da equipe</li>
        <li>Têm maior impacto no faturamento</li>
        <li>São repetitivos e propensos a erros</li>
      </ul>
      
      <h2>Exemplos Práticos</h2>
      <p>CRM automatizado, e-mail marketing, dashboards de BI, integrações entre sistemas.</p>
    `
  }
};

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts[slug];

  if (!post) {
    return (
      <div className="pt-24 pb-20 min-h-screen bg-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h1 className="font-montserrat font-bold text-4xl text-offBlack mb-4">
            Post não encontrado
          </h1>
          <Link
            to="/blog"
            className="text-deepPurple font-montserrat font-semibold hover:underline"
          >
            ← Voltar para o Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="pt-24 pb-20 min-h-screen bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link
            to="/blog"
            className="text-deepPurple font-montserrat font-semibold text-sm hover:underline"
          >
            ← Voltar para o Blog
          </Link>
        </nav>

        {/* Header do Post */}
        <header className="mb-12">
          <div className="mb-4">
            <span className="text-sm font-montserrat font-semibold text-deepPurple uppercase tracking-wide">
              {post.category}
            </span>
            <span className="text-sm text-gray-500 ml-3">
              {new Date(post.date).toLocaleDateString('pt-BR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          </div>
          
          <h1 className="font-montserrat font-bold text-4xl md:text-5xl text-offBlack tracking-tighter">
            {post.title}
          </h1>
        </header>

        {/* Conteúdo do Post */}
        <div
          className="prose prose-lg max-w-none font-roboto text-gray-800"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </article>
  );
}

