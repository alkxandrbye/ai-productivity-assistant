/**
 * Componente: FeedbackCard
 * Descripción: Muestra retroalimentación y puntuación de la evaluación
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertCircle, Star } from 'lucide-react';
import type { EvaluationResult } from '../../types/evaluation.types';
import Card from '../ui/Card';

interface FeedbackCardProps {
  evaluation: EvaluationResult;
  question: string;
  userAnswer: string;
}

export default function FeedbackCard({
  evaluation,
  question,
  userAnswer,
}: FeedbackCardProps) {
  const { score, feedback, confidence } = evaluation;

  // Determinar icono y color según puntuación
  const getScoreDetails = () => {
    if (score >= 4) {
      return {
        icon: CheckCircle,
        color: 'text-accent-correct',
        bgColor: 'bg-accent-correct/20',
        borderColor: 'border-accent-correct',
      };
    } else if (score === 3) {
      return {
        icon: AlertCircle,
        color: 'text-secondary',
        bgColor: 'bg-secondary/20',
        borderColor: 'border-secondary',
      };
    } else {
      return {
        icon: XCircle,
        color: 'text-accent-error',
        bgColor: 'bg-accent-error/20',
        borderColor: 'border-accent-error',
      };
    }
  };

  const scoreDetails = getScoreDetails();
  const Icon = scoreDetails.icon;

  return (
    <Card className="mt-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header con puntuación */}
        <div className={`flex items-center gap-4 p-4 rounded-xl ${scoreDetails.bgColor} border ${scoreDetails.borderColor}`}>
          <Icon size={32} className={scoreDetails.color} />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold text-text-main">Puntuación</h3>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => {
                  const starIndex = i + 1; // 1-based index
                  const isFilled = starIndex <= score;
                  
                  return (
                    <Star
                      key={i}
                      size={20}
                      className={
                        isFilled
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-text-secondary'
                      }
                    />
                  );
                })}
              </div>
              <span className="text-2xl font-bold text-text-main ml-2">{score}/5</span>
            </div>
            <p className="text-sm text-text-secondary">
              Confianza: {(confidence * 100).toFixed(0)}%
            </p>
          </div>
        </div>

        {/* Retroalimentación */}
        <div className="mt-6">
          <h4 className="text-lg font-semibold text-text-main mb-3">Retroalimentación</h4>
          <p className="text-text-secondary leading-relaxed">{feedback}</p>
        </div>

        {/* Pregunta y respuesta (colapsable) */}
        <details className="mt-6">
          <summary className="cursor-pointer text-text-secondary hover:text-text-main transition-colors">
            Ver pregunta y respuesta
          </summary>
          <div className="mt-4 space-y-3">
            <div>
              <p className="text-sm font-medium text-text-secondary mb-1">Pregunta:</p>
              <p className="text-text-main">{question}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-text-secondary mb-1">Tu respuesta:</p>
              <p className="text-text-secondary">{userAnswer}</p>
            </div>
          </div>
        </details>
      </motion.div>
    </Card>
  );
}

