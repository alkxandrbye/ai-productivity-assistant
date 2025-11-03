/**
 * Hook: useEvaluation
 * Descripción: Hook personalizado para manejar la evaluación de respuestas
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { useState } from 'react';
import { evaluateResponse, preloadModel } from '../ia/evaluateResponse';
import type { EvaluationResult } from '../types/evaluation.types';
import type { Question } from '../types/question.types';
import { saveEvaluation } from '../utils/storage';

export function useEvaluation() {
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isLoadingModel, setIsLoadingModel] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * Pre-carga el modelo de IA cuando el componente se monta
   */
  const preload = async () => {
    if (modelLoaded || isLoadingModel) return; // Evitar múltiples cargas
    
    setIsLoadingModel(true);
    try {
      const success = await preloadModel();
      setModelLoaded(success);
    } catch (err) {
      console.warn('Error pre-cargando modelo:', err);
      setModelLoaded(false);
    } finally {
      setIsLoadingModel(false);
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
    isLoadingModel,
    modelLoaded,
    evaluation,
    error,
  };
}

