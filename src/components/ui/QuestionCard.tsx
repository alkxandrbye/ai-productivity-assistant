/**
 * Componente: QuestionCard
 * Descripción: Renderiza una pregunta técnica con campo de respuesta
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { Question } from '../../types/question.types';
import Card from './Card';

interface QuestionCardProps {
  question: Question;
  className?: string;
}

export default function QuestionCard({ question, className = '' }: QuestionCardProps) {
  return (
    <Card animated className={className}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-start gap-4"
      >
        <div className="p-2 bg-primary/20 rounded-lg flex-shrink-0">
          <Sparkles className="text-primary" size={24} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="px-3 py-1 bg-secondary/20 text-secondary text-sm rounded-full font-medium">
              {question.category}
            </span>
            <span className="px-3 py-1 bg-slate-700 text-text-secondary text-sm rounded-full">
              Dificultad: {question.difficulty}/5
            </span>
          </div>
          <h2 className="text-2xl font-bold text-text-main leading-tight">
            {question.text}
          </h2>
        </div>
      </motion.div>
    </Card>
  );
}

