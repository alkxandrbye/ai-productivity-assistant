/**
 * Hook: useHistory
 * Descripción: Hook personalizado para manejar el historial de evaluaciones
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { useState, useEffect } from 'react';
import {
  getHistory,
  clearHistory,
} from '../utils/storage';
import type { UserHistory } from '../types/user.types';
import type { SavedEvaluation } from '../types/evaluation.types';

export function useHistory() {
  const [history, setHistory] = useState<UserHistory>(getHistory());
  const [evaluations, setEvaluations] = useState<SavedEvaluation[]>([]);

  /**
   * Carga el historial desde LocalStorage
   */
  const loadHistory = () => {
    const loaded = getHistory();
    setHistory(loaded);
    setEvaluations(loaded.evaluations);
  };

  /**
   * Limpia todo el historial
   */
  const clear = () => {
    clearHistory();
    loadHistory();
  };

  /**
   * Obtiene evaluaciones filtradas por categoría
   */
  const getEvaluationsByCategory = (category: string): SavedEvaluation[] => {
    return evaluations.filter((e) => e.category === category);
  };

  /**
   * Obtiene estadísticas básicas
   */
  const getStats = () => {
    const categories = new Set(evaluations.map((e) => e.category).filter(Boolean));
    const avgByCategory: Record<string, number> = {};

    categories.forEach((category) => {
      if (category) {
        const catEvals = getEvaluationsByCategory(category);
        const avg =
          catEvals.reduce((sum, e) => sum + e.score, 0) / catEvals.length;
        avgByCategory[category] = Number(avg.toFixed(2));
      }
    });

    return {
      total: evaluations.length,
      average: history.averageScore,
      byCategory: avgByCategory,
      categories: Array.from(categories),
    };
  };

  useEffect(() => {
    loadHistory();
  }, []);

  return {
    history,
    evaluations,
    loadHistory,
    clear,
    getEvaluationsByCategory,
    getStats,
  };
}

