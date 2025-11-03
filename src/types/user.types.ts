/**
 * Módulo: user.types.ts
 * Descripción: Tipos TypeScript para datos de usuario
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import type { SavedEvaluation } from './evaluation.types';

/**
 * Historial completo del usuario
 */
export interface UserHistory {
  /** Todas las evaluaciones realizadas */
  evaluations: SavedEvaluation[];
  /** Puntaje promedio */
  averageScore: number;
  /** Total de preguntas respondidas */
  totalAnswered: number;
  /** Última fecha de actualización */
  lastUpdated: string;
}

/**
 * Estadísticas del usuario (futuro)
 */
export interface UserStats {
  /** Puntaje promedio por categoría */
  scoresByCategory: Record<string, number>;
  /** Preguntas más difíciles */
  hardestQuestions: string[];
  /** Progreso semanal */
  weeklyProgress: number[];
}

