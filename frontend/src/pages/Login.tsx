import React, { useState, useCallback } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { isAuthenticated, login, register, isLoading, error } = useAuth();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleInputChange = useCallback(
    (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData(prev => ({ ...prev, [field]: e.target.value }));
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        if (isLoginMode) {
          await login({ email: formData.email, password: formData.password });
        } else {
          await register({
            name: formData.name,
            email: formData.email,
            password: formData.password,
          });
        }
      } catch (error) {
        // Erreur gérée par le contexte
      }
    },
    [formData, isLoginMode, login, register]
  );

  const toggleMode = useCallback(() => {
    setIsLoginMode(prev => !prev);
    setFormData({ name: '', email: '', password: '' });
  }, []);

  return (
<div className="min-h-screen flex items-center justify-center bg-gray-50">
  <div className="w-1/4 bg-white rounded-2xl shadow-xl border border-purple-100 p-6 box-border">
    
    {/* Header */}
    <div className="text-center mb-8">
      <div className="w-[50px] h-[50px] bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-purple-700">
        {isLoginMode ? 'Connexion' : 'Inscription'}
      </h2>
      <p className="text-gray-500 text-sm mt-1">
        {isLoginMode ? 'Connectez-vous à votre compte' : 'Créez votre compte'}
      </p>
    </div>

    {/* Form */}
    <form onSubmit={handleSubmit} className="space-y-4">
      {!isLoginMode && (
        <input
          type="text"
          placeholder="Nom complet"
          value={formData.name}
          onChange={handleInputChange('name')}
          className="block w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
          required
        />
      )}

      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleInputChange('email')}
        className="block w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
        required
      />

      <input
        type="password"
        placeholder="Mot de passe"
        value={formData.password}
        onChange={handleInputChange('password')}
        className="block w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
        required
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
      >
        {isLoading ? 'Chargement...' : isLoginMode ? 'Se connecter' : "S'inscrire"}
      </button>
    </form>

    <div className="mt-6 text-center">
      <button
        onClick={toggleMode}
        className="text-purple-600 hover:text-purple-800 text-sm font-medium"
      >
        {isLoginMode ? "Pas encore de compte ? S'inscrire" : 'Déjà un compte ? Se connecter'}
      </button>
    </div>
  </div>
</div>

  
  );
}
