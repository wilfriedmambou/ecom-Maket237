// src/utils/authUtils.ts
import type { User } from '../api/types';

const authUtils = {
  // Récupérer l'utilisateur depuis le localStorage
  getUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Vérifier si l'utilisateur est authentifié
  isAuthenticated(): boolean {
    const token = localStorage.getItem('access_token');
    return !!token;
  },

  // Sauvegarder l'utilisateur dans le localStorage
  setUser(user: User): void {
    localStorage.setItem('user', JSON.stringify(user));
  },

  // Déconnecter l'utilisateur (nettoyer le localStorage)
  logout(): void {
    localStorage.removeItem('user');
    localStorage.removeItem('access_token');
  },

  // Sauvegarder le token d'accès
  setToken(token: string): void {
    localStorage.setItem('access_token', token);
  },

  // Récupérer le token d'accès
  getToken(): string | null {
    return localStorage.getItem('access_token');
  }
};

export default authUtils;