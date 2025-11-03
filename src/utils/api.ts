/**
 * Módulo: api.ts
 * Descripción: Funciones preparadas para futuras llamadas al backend
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 * 
 * NOTA: Actualmente el proyecto es 100% frontend.
 * Este módulo está preparado para cuando se integre un backend.
 */

import type { ApiResponse, SyncHistoryRequest, SyncHistoryResponse, AuthRequest, AuthResponse } from '../types/api.types';

// URL base del API (configurable mediante .env)
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Realiza una petición HTTP genérica
 */
async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || 'Error en la petición',
      };
    }

    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error de conexión',
    };
  }
}

/**
 * Sincroniza el historial con el servidor (futuro)
 */
export async function syncHistory(
  request: SyncHistoryRequest
): Promise<ApiResponse<SyncHistoryResponse>> {
  // Por ahora retorna éxito local
  if (!API_BASE_URL) {
    return {
      success: true,
      data: {
        synced: request.evaluations.length,
      },
    };
  }

  return fetchApi<SyncHistoryResponse>('/api/history/sync', {
    method: 'POST',
    body: JSON.stringify(request),
  });
}

/**
 * Autentica al usuario (futuro)
 */
export async function login(
  credentials: AuthRequest
): Promise<ApiResponse<AuthResponse>> {
  if (!API_BASE_URL) {
    return {
      success: false,
      error: 'Backend no configurado. Esta función requiere un servidor.',
    };
  }

  return fetchApi<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

/**
 * Registra un nuevo usuario (futuro)
 */
export async function register(
  credentials: AuthRequest & { name: string }
): Promise<ApiResponse<AuthResponse>> {
  if (!API_BASE_URL) {
    return {
      success: false,
      error: 'Backend no configurado. Esta función requiere un servidor.',
    };
  }

  return fetchApi<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

