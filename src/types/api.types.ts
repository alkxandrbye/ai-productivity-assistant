/**
 * Módulo: api.types.ts
 * Descripción: Tipos TypeScript para futuras APIs del backend
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import type { SavedEvaluation } from './evaluation.types';

/**
 * Respuesta genérica de API
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * Request para sincronizar historial (futuro)
 */
export interface SyncHistoryRequest {
  evaluations: SavedEvaluation[];
  userId: string;
}

/**
 * Response de sincronización (futuro)
 */
export interface SyncHistoryResponse {
  synced: number;
  conflicts?: SavedEvaluation[];
}

/**
 * Request de autenticación (futuro)
 */
export interface AuthRequest {
  email: string;
  password: string;
}

/**
 * Response de autenticación (futuro)
 */
export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

