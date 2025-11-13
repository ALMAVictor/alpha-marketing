import React from 'react';

export default function Footer() {
  return (
    <footer className="py-16 bg-offBlack text-gray-400">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-deepPurple rounded-full flex items-center justify-center text-white font-montserrat font-bold text-lg">
            A
          </div>
          <span className="font-montserrat font-semibold text-lg text-white">ALPHA</span>
        </div>
        <p className="mt-6 md:mt-0 text-sm">
          © {new Date().getFullYear()} ALPHA Marketing & Softwares. Todos os direitos reservados.
        </p>
        <p className="mt-4 md:mt-0 text-sm">
          Resultados. Não promessas.
        </p>
      </div>
    </footer>
  );
}

