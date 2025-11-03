/**
 * Módulo: sync.service.ts
 * Descripción: Servicio de sincronización con backend (preparado para futuro)
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 * 
 * NOTA: Este servicio está preparado para cuando se integre un backend.
 * Actualmente el proyecto funciona 100% local con LocalStorage.
 */

import { syncHistory } from '../utils/api';
import type { SavedEvaluation } from '../types/evaluation.types';
import type { SyncHistoryRequest } from '../types/api.types';
import { getAllEvaluations } from '../utils/storage';

/**
 * Sincroniza el historial local con el servidor
 * @param userId ID del usuario
 */
export async function syncUserHistory(userId: string): Promise<void> {
  const evaluations = getAllEvaluations();
  
  const request: SyncHistoryRequest = {
    evaluations,
    userId,
  };
  
  const response = await syncHistory(request);
  
  if (!response.success) {
    throw new Error(response.error || 'Error al sincronizar historial');
  }
  
  // Manejar conflictos si los hay (futuro)
  if (response.data?.conflicts) {
    console.warn('Conflictos detectados:', response.data.conflicts);
    // Lógica de resolución de conflictos aquí
  }
}

/**
 * Descarga el historial desde el servidor
 */
export async function downloadUserHistory(_userId: string): Promise<SavedEvaluation[]> {
  // Implementar cuando haya backend
  throw new Error('Funcionalidad no implementada. Requiere backend.');
}

