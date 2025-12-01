/**
 * Tipos relacionados con usuarios
 */

export interface User {
  id?: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
  createdAt?: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}
