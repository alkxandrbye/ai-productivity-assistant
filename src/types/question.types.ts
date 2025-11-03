/**
 * Módulo: question.types.ts
 * Descripción: Tipos TypeScript para preguntas técnicas
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

/**
 * Pregunta técnica individual
 */
export interface Question {
  /** ID único de la pregunta */
  id: string;
  /** Texto de la pregunta */
  text: string;
  /** Categoría o tema */
  category: string;
  /** Nivel de dificultad (1-5) */
  difficulty: number;
  /** Palabras clave esperadas en la respuesta */
  keywords: string[];
  /** Respuesta modelo de referencia (opcional) */
  modelAnswer?: string;
}

/**
 * Conjunto de preguntas por categoría
 */
export interface QuestionCategory {
  /** Nombre de la categoría */
  name: string;
  /** Preguntas de esta categoría */
  questions: Question[];
}

