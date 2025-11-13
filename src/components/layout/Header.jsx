import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'p-4 md:p-6 bg-white/95 backdrop-blur-sm shadow-lg' : 'p-6 md:p-8 bg-white shadow-md'
    }`}>
      <div className="container mx-auto flex justify-between items-center">
        {/* LOGO */}
        <Link to="/" className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
          <div className="w-10 h-10 bg-deepPurple rounded-full flex items-center justify-center text-white font-montserrat font-bold text-xl transition-transform duration-300 hover:rotate-12">
            A
          </div>
          <span className="font-montserrat font-semibold text-xl text-deepPurple">ALPHA</span>
        </Link>
        
        {/* Navegação */}
        <nav className="flex items-center space-x-6">
          <Link
            to="/blog"
            className="hidden sm:inline-block font-montserrat font-semibold text-sm text-offBlack hover:text-deepPurple transition-all duration-300 relative group"
          >
            Blog
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-deepPurple transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <a 
            href="#cta-final" 
            className="hidden sm:inline-block bg-deepPurple text-white font-montserrat font-semibold text-sm px-6 py-3 rounded-lg shadow-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            Receba seu Diagnóstico
          </a>
        </nav>
      </div>
    </header>
  );
}

