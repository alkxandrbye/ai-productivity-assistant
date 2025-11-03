/**
 * Componente: Navbar
 * Descripción: Barra de navegación superior fija
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { Link, useLocation } from 'react-router-dom';
import { Brain, Home, Play, History, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import ThemeToggle from '../ui/ThemeToggle';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Inicio', icon: Home },
    { path: '/practice', label: 'Practicar', icon: Play },
    { path: '/history', label: 'Historial', icon: History },
    { path: '/about', label: 'Acerca de', icon: Info },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Brain className="text-primary" size={28} />
            </motion.div>
            <span className="text-xl font-bold text-text-main group-hover:text-primary transition-colors">
              Tutor de Entrevistas IA
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg transition-colors
                    ${isActive
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-main hover:bg-slate-800'
                    }
                  `}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button (simplificado) */}
          <div className="md:hidden flex items-center gap-2">
            {navItems.slice(0, 2).map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    p-2 rounded-lg transition-colors
                    ${isActive ? 'bg-primary text-white' : 'text-text-secondary'}
                  `}
                >
                  <Icon size={20} />
                </Link>
              );
            })}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}

