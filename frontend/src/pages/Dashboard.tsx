// src/pages/Dashboard.tsx - Version Context
import { useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductsContext';
import { ProductList } from '../components/ProductList';
import { LogOut } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();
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
  } = useProducts();

  const handleLogout = useCallback(() => {
    if (window.confirm('Se déconnecter ?')) {
      logout();
    }
  }, [logout]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">Gestion Produits</h1>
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

      {/* Contenu */}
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