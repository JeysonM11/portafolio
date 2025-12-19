"use client";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
      <nav className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <a href="/" className="text-2xl font-bold text-blue-600">
            Portafolio
          </a>
          
          <ul className="hidden md:flex space-x-8">
            <li>
              <a 
                href="#inicio" 
                className="hover:text-blue-600 transition"
              >
                Inicio
              </a>
            </li>
            <li>
              <a 
                href="#proyectos" 
                className="hover:text-blue-600 transition"
              >
                Proyectos
              </a>
            </li>
            <li>
              <a 
                href="#contacto" 
                className="hover:text-blue-600 transition"
              >
                Contacto
              </a>
            </li>
          </ul>

          {/* Mobile menu button */}
          <button className="md:hidden">
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4 6h16M4 12h16M4 18h16" 
              />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
