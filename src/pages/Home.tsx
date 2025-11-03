/**
 * Página: Home
 * Descripción: Página principal con bienvenida y descripción
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Brain, TrendingUp, Zap } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function Home() {
  const features = [
    {
      icon: Brain,
      title: 'IA Local',
      description: 'Evaluación con modelos de IA ejecutándose directamente en tu navegador, sin necesidad de conexión.',
    },
    {
      icon: Zap,
      title: 'Instantáneo',
      description: 'Obtén retroalimentación inmediata sobre tus respuestas técnicas.',
    },
    {
      icon: TrendingUp,
      title: 'Seguimiento',
      description: 'Guarda tu historial de prácticas y mejora con el tiempo.',
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-text-main mb-6">
            Practica Entrevistas Técnicas con{' '}
            <span className="text-primary">IA</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
            Mejora tus habilidades técnicas con retroalimentación automática generada
            por inteligencia artificial. 100% gratuito y completamente offline.
          </p>
          <Link to="/practice">
            <Button size="lg" icon={Play}>
              Comenzar a Practicar
            </Button>
          </Link>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/20 rounded-xl">
                      <Icon size={32} className="text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-text-main mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* How it works */}
        <Card className="mb-12">
          <h2 className="text-2xl font-bold text-text-main mb-4">Cómo Funciona</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold text-text-main mb-1">
                  Responde preguntas técnicas
                </h4>
                <p className="text-text-secondary">
                  Se te presenta una pregunta aleatoria sobre programación, desarrollo web, bases de datos, etc.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold text-text-main mb-1">
                  Escribe tu respuesta
                </h4>
                <p className="text-text-secondary">
                  Responde con tus propias palabras, explicando el concepto o resolviendo el problema.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold text-text-main mb-1">
                  Recibe retroalimentación instantánea
                </h4>
                <p className="text-text-secondary">
                  La IA analiza tu respuesta y te da una puntuación del 1 al 5, junto con comentarios útiles para mejorar.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

