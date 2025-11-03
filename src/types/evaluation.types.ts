/**
 * Módulo: evaluation.types.ts
 * Descripción: Tipos TypeScript para evaluación de respuestas
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

/**
 * Resultado de la evaluación de una respuesta
 */
export interface EvaluationResult {
  /** Puntaje del 1 al 5 */
  score: number;
  /** Retroalimentación textual generada */
  feedback: string;
  /** Nivel de confianza de la evaluación (0 a 1) */
  confidence: number;
}

/**
 * Datos completos de una evaluación guardada
 */
export interface SavedEvaluation extends EvaluationResult {
  /** ID único de la evaluación */
  id: string;
  /** Pregunta planteada */
  question: string;
  /** Respuesta del usuario */
  userAnswer: string;
  /** Fecha y hora de la evaluación */
  timestamp: string;
  /** Categoría o tema de la pregunta (opcional) */
  category?: string;
}

