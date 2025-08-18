// src/pages/Dashboard-Redux.tsx - Version Redux
import  { useCallback } from 'react';
import { useReduxProducts } from '../hooks/useReduxProducts';
import { useAppSelector } from '../store/index';
import { ProductList } from '../components/ProductList';
import { LogOut } from 'lucide-react';
import type { User } from '../api/types';

export default function DashboardRedux() {
    const { user } = useAppSelector((state: any) => state.auth) as unknown as { user: User | null };
    const {
    products,
    isLoading,
    error,
    searchTerm,
    createProduct,
    updateProduct,
    deleteProduct,
    setSearchTerm,
    clearError,
  } = useReduxProducts();

  const handleLogout = useCallback(() => {
    if (window.confirm('Se déconnecter ?')) {
      // Dispatch logout action
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">Gestion Produits (Redux)</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Bonjour, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="flex items-center px-3 py-1 text-sm border rounded hover:bg-gray-50"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
            <button onClick={clearError} className="ml-2 underline">
              Fermer
            </button>
          </div>
        )}

        <ProductList
          products={products}
          isLoading={isLoading}
          searchTerm={searchTerm}
          onCreateProduct={createProduct}
          onUpdateProduct={updateProduct}
          onDeleteProduct={deleteProduct}
          onSearch={setSearchTerm}
          error={error}
        />
      </main>
    </div>
  );
}