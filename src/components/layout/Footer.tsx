/**
 * Componente: Footer
 * Descripción: Pie de página minimalista
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { Github, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-secondary text-sm flex items-center gap-2">
            Hecho con <Heart size={16} className="text-accent-error" fill="currentColor" /> por Erik Buitron
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-primary transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="/docs"
              className="text-text-secondary hover:text-primary transition-colors text-sm"
            >
              Documentación
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

