import React from 'react';
import { Link } from 'react-router-dom';

// Exemplo de estrutura de posts - você pode substituir por uma API ou CMS
const blogPosts = [
  {
    id: 1,
    slug: 'como-aumentar-conversoes-com-dados',
    title: 'Como Aumentar Conversões Usando Dados, Não "Achismo"',
    excerpt: 'Aprenda como analisar seus dados de tráfego e funil para identificar gargalos reais e aumentar suas conversões de forma sustentável.',
    date: '2024-01-15',
    category: 'Marketing'
  },
  {
    id: 2,
    slug: 'automatizacao-que-gera-resultados',
    title: 'Automação que Gera Resultados: O Guia Completo',
    excerpt: 'Descubra quais processos do seu negócio devem ser automatizados primeiro para maximizar ROI e escalar operações.',
    date: '2024-01-10',
    category: 'Automação'
  },
  // Adicione mais posts aqui
];

export default function BlogPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header do Blog */}
        <div className="text-center mb-16">
          <h1 className="font-montserrat font-bold text-5xl md:text-6xl text-offBlack tracking-tighter">
            Blog ALPHA
          </h1>
          <p className="mt-6 text-xl text-gray-700 font-roboto max-w-2xl mx-auto">
            Insights sobre marketing de performance, automação e crescimento baseado em dados.
          </p>
        </div>

        {/* Lista de Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-gray-50 rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">
                <span className="text-xs font-montserrat font-semibold text-deepPurple uppercase tracking-wide">
                  {post.category}
                </span>
                <span className="text-xs text-gray-500 ml-3">
                  {new Date(post.date).toLocaleDateString('pt-BR')}
                </span>
              </div>
              
              <h2 className="font-montserrat font-bold text-xl text-offBlack mb-3">
                <Link
                  to={`/blog/${post.slug}`}
                  className="hover:text-deepPurple transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              
              <p className="text-gray-700 font-roboto text-sm mb-4 line-clamp-3">
                {post.excerpt}
              </p>
              
              <Link
                to={`/blog/${post.slug}`}
                className="text-deepPurple font-montserrat font-semibold text-sm hover:underline inline-flex items-center"
              >
                Ler mais →
              </Link>
            </article>
          ))}
        </div>

        {/* Mensagem se não houver posts */}
        {blogPosts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 font-roboto text-lg">
              Em breve, novos conteúdos sobre marketing e tecnologia.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

