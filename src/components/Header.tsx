"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-900 shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex justify-between items-center">
          <a 
            href="#inicio" 
            onClick={(e) => handleNavClick(e, '#inicio')}
            className="text-xl font-bold text-white hover:text-primary-400 transition-colors"
          >
            <span className="bg-gradient-to-r from-primary-400 to-cyber-500 bg-clip-text text-transparent">JM</span>
          </a>
          
          <ul className="hidden md:flex space-x-8">
            <li>
              <a 
                href="#inicio"
                onClick={(e) => handleNavClick(e, '#inicio')}
                className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
              >
                Inicio
              </a>
            </li>
            <li>
              <a 
                href="#experiencia"
                onClick={(e) => handleNavClick(e, '#experiencia')}
                className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
              >
                Experiencia
              </a>
            </li>
            <li>
              <a 
                href="#habilidades"
                onClick={(e) => handleNavClick(e, '#habilidades')}
                className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
              >
                Habilidades
              </a>
            </li>
            <li>
              <a 
                href="#proyectos"
                onClick={(e) => handleNavClick(e, '#proyectos')}
                className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
              >
                Proyectos
              </a>
            </li>
          </ul>

          <a 
            href="#contacto"
            onClick={(e) => handleNavClick(e, '#contacto')}
            className="hidden md:block bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-primary-500/30"
          >
            Contratar
          </a>
        </div>
      </nav>
    </header>
  );
}
