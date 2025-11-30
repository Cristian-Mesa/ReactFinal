/**
 * Tipos comunes reutilizables
 */

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface Favorite {
  id: string;
  title: string;
  url: string;
  date: string;
  type: 'apod' | 'gallery' | 'planet';
  description?: string;
  savedAt?: Date;
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

export interface Mission {
  name: string;
  status: 'Activa' | 'Completada' | 'Planeada';
  icon: string;
  description?: string;
}
