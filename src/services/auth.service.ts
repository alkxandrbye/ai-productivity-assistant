/**
 * Módulo: auth.service.ts
 * Descripción: Servicio de autenticación (preparado para futuro backend)
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 * 
 * NOTA: Este servicio está preparado para cuando se integre un backend.
 * Actualmente el proyecto es 100% frontend y no requiere autenticación.
 */

import { login, register } from '../utils/api';
import type { AuthRequest, AuthResponse } from '../types/api.types';

/**
 * Inicia sesión de usuario
 * @param credentials Email y contraseña
 * @returns Token de autenticación y datos del usuario
 */
export async function signIn(credentials: AuthRequest): Promise<AuthResponse | null> {
  const response = await login(credentials);
  
  if (response.success && response.data) {
    // Guardar token en localStorage (futuro)
    localStorage.setItem('auth_token', response.data.token);
    return response.data;
  }
  
  throw new Error(response.error || 'Error al iniciar sesión');
}

/**
 * Registra un nuevo usuario
 * @param userData Datos del usuario
 * @returns Token de autenticación y datos del usuario
 */
export async function signUp(
  userData: AuthRequest & { name: string }
): Promise<AuthResponse | null> {
  const response = await register(userData);
  
  if (response.success && response.data) {
    localStorage.setItem('auth_token', response.data.token);
    return response.data;
  }
  
  throw new Error(response.error || 'Error al registrarse');
}

/**
 * Cierra sesión del usuario
 */
export function signOut(): void {
  localStorage.removeItem('auth_token');
}

/**
 * Verifica si el usuario está autenticado
 */
export function isAuthenticated(): boolean {
  return !!localStorage.getItem('auth_token');
}

