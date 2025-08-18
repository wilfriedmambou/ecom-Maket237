// src/components/ProductList.tsx
import React, { useState, useCallback, useMemo } from 'react';
import type { Product, CreateProductDto, UpdateProductDto } from '../api/types';
import { ProductCard } from './ProductCard';
import { ProductForm } from './ProductForm';
import { Plus, Search } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';

interface ProductListProps {
  products: Product[];
  isLoading: boolean;
  searchTerm: string;
  onCreateProduct: (data: CreateProductDto) => Promise<void>;
  onUpdateProduct: (id: number, data: UpdateProductDto) => Promise<void>;
  onDeleteProduct: (id: number) => Promise<void>;
  onSearch: (term: string) => void;
  error?: string | null;
}

export const ProductList = React.memo<ProductListProps>(({
  products,
  isLoading,
  searchTerm,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
  onSearch,
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  const [deletingIds, setDeletingIds] = useState<Set<number>>(new Set());

  // Debounce pour la recherche
  const debouncedSearch = useDebounce(localSearchTerm, 300);

  // Effet pour la recherche debouncée
  React.useEffect(() => {
    onSearch(debouncedSearch);
  }, [debouncedSearch, onSearch]);

  // Handlers avec useCallback
  const handleOpenForm = useCallback(() => {
    setEditingProduct(null);
    setIsFormOpen(true);
  }, []);

  const handleEditProduct = useCallback((product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingProduct(null);
  }, []);

  const handleSubmit = useCallback(async (data: CreateProductDto | UpdateProductDto) => {
    try {
      if (editingProduct) {
        await onUpdateProduct(editingProduct.id, data);
      } else {
        await onCreateProduct(data as CreateProductDto);
      }
      handleCloseForm();
    } catch (error) {
      // L'erreur est gérée par les hooks
    }
  }, [editingProduct, onUpdateProduct, onCreateProduct, handleCloseForm]);

  const handleDeleteProduct = useCallback(async (id: number) => {
    try {
      setDeletingIds(prev => new Set([...prev, id]));
      await onDeleteProduct(id);
    } catch (error) {
      // L'erreur est gérée par les hooks
    } finally {
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  }, [onDeleteProduct]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearchTerm(e.target.value);
  }, []);

  // Stats calculées avec useMemo
  const stats = useMemo(() => {
    const total = products.length;
    const lowStock = products.filter(p => p.quantity < 10).length;
    const outOfStock = products.filter(p => p.quantity === 0).length;
    
    return { total, lowStock, outOfStock };
  }, [products]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Produits</h1>
          <p className="text-sm text-gray-600">
            {stats.total} produits • {stats.lowStock} stock faible • {stats.outOfStock} rupture
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={localSearchTerm}
              onChange={handleSearchChange}
              className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <button
            onClick={handleOpenForm}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Nouveau
          </button>
        </div>
      </div>

      {/* Formulaire modal */}
      {isFormOpen && (
        <ProductForm
          product={editingProduct || undefined}
          onSubmit={handleSubmit}
          onCancel={handleCloseForm}
          isLoading={isLoading}
        />
      )}

      {/* Liste des produits */}
      {isLoading && products.length === 0 ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2">Chargement...</span>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun produit</h3>
          <p className="text-gray-600 mb-4">
            {localSearchTerm ? 'Aucun résultat pour cette recherche' : 'Commencez par créer un produit'}
          </p>
          <button
            onClick={handleOpenForm}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Créer le premier produit
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
              isDeleting={deletingIds.has(product.id)}
            />
          ))}
        </div>
      )}

      {/* Indicateur de chargement pendant les opérations */}
      {isLoading && products.length > 0 && (
        <div className="fixed bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Opération en cours...
          </div>
        </div>
      )}
    </div>
  );
});