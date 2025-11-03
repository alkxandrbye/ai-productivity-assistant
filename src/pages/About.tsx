/**
 * Página: About
 * Descripción: Información sobre el proyecto y tecnologías utilizadas
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { motion } from 'framer-motion';
import { Code, Zap, Database, Sparkles, Github, ExternalLink } from 'lucide-react';
import Card from '../components/ui/Card';

export default function About() {
  const technologies = [
    {
      name: 'React + Vite',
      description: 'Framework moderno y rápido para construir interfaces de usuario',
      icon: Code,
      color: 'text-blue-400',
    },
    {
      name: 'Transformers.js',
      description: 'Ejecuta modelos de IA directamente en el navegador sin APIs',
      icon: Sparkles,
      color: 'text-purple-400',
    },
    {
      name: 'TailwindCSS',
      description: 'Framework de utilidades CSS para diseño rápido y responsivo',
      icon: Zap,
      color: 'text-cyan-400',
    },
    {
      name: 'Framer Motion',
      description: 'Biblioteca de animaciones para React con declaraciones simples',
      icon: Zap,
      color: 'text-pink-400',
    },
    {
      name: 'LocalStorage',
      description: 'Almacenamiento local del navegador para guardar historial',
      icon: Database,
      color: 'text-green-400',
    },
  ];

  return (
    <div className="min-h-screen pt-16 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-text-main mb-6">Acerca del Proyecto</h1>

          <Card className="mb-8">
            <h2 className="text-2xl font-bold text-text-main mb-4">Objetivo</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              Tutor de Entrevistas IA es una aplicación web gratuita diseñada para ayudar
              a desarrolladores a practicar entrevistas técnicas. Utiliza inteligencia artificial
              local (Transformers.js) para evaluar respuestas y proporcionar retroalimentación
              automática, todo sin necesidad de conexión a servidores externos o APIs pagas.
            </p>
            <p className="text-text-secondary leading-relaxed">
              El proyecto está construido con tecnologías open source y se ejecuta completamente
              en el navegador del usuario, garantizando privacidad y disponibilidad offline.
            </p>
          </Card>

          <Card className="mb-8">
            <h2 className="text-2xl font-bold text-text-main mb-4">Tecnologías Utilizadas</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {technologies.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.name}
                    className="p-4 bg-slate-900 rounded-xl border border-slate-700"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className={tech.color} size={24} />
                      <h3 className="font-semibold text-text-main">{tech.name}</h3>
                    </div>
                    <p className="text-sm text-text-secondary">{tech.description}</p>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="mb-8">
            <h2 className="text-2xl font-bold text-text-main mb-4">Características</h2>
            <ul className="space-y-2 text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Evaluación automática con IA local</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Retroalimentación detallada y puntuación del 1 al 5</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Historial completo de prácticas guardado localmente</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>100% gratuito y sin necesidad de registro</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Funciona completamente offline después de la primera carga</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Diseño moderno y responsivo</span>
              </li>
            </ul>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold text-text-main mb-4">Información del Proyecto</h2>
            <div className="space-y-3 text-text-secondary">
              <p>
                <span className="font-semibold text-text-main">Autor:</span> Erik Buitron
              </p>
              <p>
                <span className="font-semibold text-text-main">Versión:</span> 1.0.0
              </p>
              <p>
                <span className="font-semibold text-text-main">Licencia:</span> Open Source
              </p>
              <div className="flex items-center gap-4 pt-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary hover:text-secondary transition-colors"
                >
                  <Github size={20} />
                  <span>Código Fuente</span>
                  <ExternalLink size={16} />
                </a>
                <a
                  href="/docs"
                  className="flex items-center gap-2 text-primary hover:text-secondary transition-colors"
                >
                  <span>Documentación</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

