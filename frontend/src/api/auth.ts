// src/api/auth.ts
import api from './client';
import type { LoginDto, RegisterDto, AuthResponse, User } from './types';

export const authApi = {
  async login(credentials: LoginDto): Promise<AuthResponse> {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  },

  async register(userData: RegisterDto): Promise<AuthResponse> {
    const { data } = await api.post('/auth/register', userData);
    return data;
  },

  async getCurrentUser(): Promise<User> {
    const { data } = await api.get('/auth/me');
    return data;
  },
};