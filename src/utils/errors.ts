/**
 * Módulo: errors.ts
 * Descripción: Manejo centralizado de errores
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

/**
 * Clase de error personalizada para la aplicación
 */
export class AppError extends Error {
  code: string;
  statusCode: number;

  constructor(message: string, code: string, statusCode: number = 500) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
  }
}

/**
 * Tipos de errores comunes
 */
export const ErrorCodes = {
  MODEL_LOAD_ERROR: 'MODEL_LOAD_ERROR',
  EVALUATION_ERROR: 'EVALUATION_ERROR',
  STORAGE_ERROR: 'STORAGE_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
} as const;

/**
 * Muestra un mensaje de error amigable al usuario
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof AppError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Ha ocurrido un error inesperado. Por favor, intenta nuevamente.';
}

/**
 * Logs de error para debugging (solo en desarrollo)
 */
export function logError(error: unknown, context?: string): void {
  if (import.meta.env.DEV) {
    console.error(`[Error${context ? ` en ${context}` : ''}]:`, error);
  }
}

