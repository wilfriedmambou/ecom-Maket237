// src/hooks/useReduxAuth.ts
import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { 
  loginUser, 
  registerUser, 
  logoutUser, 
  getCurrentUser,
  clearError,
} from '../store/authSlice';
import type { LoginDto, RegisterDto, User } from '../api/types';

  
  
export function useReduxAuth() {
  const dispatch = useAppDispatch();
  
  // Sélecteurs
  const isAuthenticated = useAppSelector((state: any) => state.auth.isAuthenticated) as boolean;
  const user = useAppSelector((state: any) => state.auth.user) as User | null;
  const isLoading = useAppSelector((state: any) => state.auth.isLoading) as boolean;
  const error = useAppSelector((state: any) => state.auth.error) as string | null;

  // Actions avec useCallback
  const login = useCallback(async (credentials: LoginDto) => {
    const result = await dispatch(loginUser(credentials));
    if (loginUser.rejected.match(result)) {
      throw new Error(result.payload);
    }
    return result.payload;
  }, [dispatch]);

  const register = useCallback(async (userData: RegisterDto) => {
    const result = await dispatch(registerUser(userData));
    if (registerUser.rejected.match(result)) {
      throw new Error(result.payload);
    }
    return result.payload;
  }, [dispatch]);

  const logout = useCallback(() => {
    dispatch(logoutUser());
  }, [dispatch]);

  const checkAuth = useCallback(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    // État
    user,
    isAuthenticated,
    isLoading,
    error,
    
    // Actions
    login,
    register,
    logout,
    checkAuth,
    clearError: clearAuthError,
  };
}
