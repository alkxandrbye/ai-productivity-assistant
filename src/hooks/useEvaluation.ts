/**
 * Hook: useEvaluation
 * Descripción: Hook personalizado para manejar la evaluación de respuestas
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { useState } from 'react';
import { evaluateResponse, preloadModel } from '../ia/evaluateResponse';
import { EvaluationResult } from '../types/evaluation.types';
import { Question } from '../types/question.types';
import { saveEvaluation } from '../utils/storage';

export function useEvaluation() {
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * Pre-carga el modelo de IA cuando el componente se monta
   */
  const preload = async () => {
    try {
      await preloadModel();
    } catch (err) {
      console.warn('Error pre-cargando modelo:', err);
    }
  };

  /**
   * Evalúa una respuesta del usuario
   */
  const evaluate = async (question: Question, userAnswer: string) => {
    if (!userAnswer.trim()) {
      setError('Por favor, escribe una respuesta antes de evaluar.');
      return;
    }

    setIsEvaluating(true);
    setError(null);
    setEvaluation(null);

    try {
      const result = await evaluateResponse(question.text, userAnswer);
      setEvaluation(result);

      // Guardar en historial
      saveEvaluation(question.text, userAnswer, result, question.category);

      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al evaluar la respuesta.';
      setError(errorMessage);
      throw err;
    } finally {
      setIsEvaluating(false);
    }
  };

  /**
   * Resetea el estado de evaluación
   */
  const reset = () => {
    setEvaluation(null);
    setError(null);
    setIsEvaluating(false);
  };

  return {
    evaluate,
    preload,
    reset,
    isEvaluating,
    evaluation,
    error,
  };
}

