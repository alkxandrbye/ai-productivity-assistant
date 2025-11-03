/**
 * Módulo: storage.ts
 * Descripción: Gestión de almacenamiento local (LocalStorage/IndexedDB)
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import type { SavedEvaluation, EvaluationResult } from '../types/evaluation.types';
import type { UserHistory } from '../types/user.types';

const STORAGE_KEYS = {
  HISTORY: 'tutor-entrevistas-history',
  SETTINGS: 'tutor-entrevistas-settings',
} as const;

/**
 * Guarda una evaluación en el historial local
 */
export function saveEvaluation(
  question: string,
  userAnswer: string,
  evaluation: EvaluationResult,
  category?: string
): SavedEvaluation {
  const savedEval: SavedEvaluation = {
    ...evaluation,
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    question,
    userAnswer,
    timestamp: new Date().toISOString(),
    category,
  };

  const history = getHistory();
  history.evaluations.push(savedEval);
  
  // Actualizar estadísticas
  history.totalAnswered = history.evaluations.length;
  history.averageScore = calculateAverageScore(history.evaluations);
  history.lastUpdated = new Date().toISOString();

  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    return savedEval;
  } catch (error) {
    console.error('Error guardando evaluación:', error);
    throw new Error('No se pudo guardar la evaluación. Verifica el espacio de almacenamiento.');
  }
}

/**
 * Obtiene el historial completo del usuario
 */
export function getHistory(): UserHistory {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error leyendo historial:', error);
  }

  // Retornar historial vacío si no existe
  return {
    evaluations: [],
    averageScore: 0,
    totalAnswered: 0,
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * Obtiene todas las evaluaciones guardadas
 */
export function getAllEvaluations(): SavedEvaluation[] {
  return getHistory().evaluations;
}

/**
 * Elimina el historial completo
 */
export function clearHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch (error) {
    console.error('Error limpiando historial:', error);
    throw new Error('No se pudo limpiar el historial.');
  }
}

/**
 * Calcula el puntaje promedio de las evaluaciones
 */
function calculateAverageScore(evaluations: SavedEvaluation[]): number {
  if (evaluations.length === 0) return 0;
  
  const sum = evaluations.reduce((acc, evaluation) => acc + evaluation.score, 0);
  return Number((sum / evaluations.length).toFixed(2));
}

/**
 * Guarda configuración del usuario (tema, preferencias, etc.)
 */
export function saveSettings(settings: Record<string, any>): void {
  try {
    const current = getSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
  } catch (error) {
    console.error('Error guardando configuración:', error);
  }
}

/**
 * Obtiene la configuración del usuario
 */
export function getSettings(): Record<string, any> {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error leyendo configuración:', error);
  }
  return {};
}

