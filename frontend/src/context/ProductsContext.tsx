// src/context/ProductsContext.tsx
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { productsApi } from '../api/product';
import type { Product, CreateProductDto, UpdateProductDto } from '../api/types';

interface ProductsContextType {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  searchTerm: string;
  
  // Actions CRUD
  createProduct: (data: CreateProductDto) => Promise<void>;
  updateProduct: (id: number, data: UpdateProductDto) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
  loadProducts: () => Promise<void>;
  
  // Actions de recherche
  setSearchTerm: (term: string) => void;
  
  // Utilitaires
  clearError: () => void;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTermState] = useState('');

  // Charger les produits
  const loadProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await productsApi.getProducts();
      setProducts(response.data);
    } catch (error: any) {
      setError(error.message || 'Erreur lors du chargement');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Créer un produit
  const createProduct = useCallback(async (data: CreateProductDto) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const newProduct = await productsApi.createProduct(data);
      setProducts(prev => [newProduct, ...prev]);
    } catch (error: any) {
      setError(error.message || 'Erreur lors de la création');
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Mettre à jour un produit
  const updateProduct = useCallback(async (id: number, data: UpdateProductDto) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const updatedProduct = await productsApi.updateProduct(id, data);
      setProducts(prev => prev.map(p => p.id === id ? updatedProduct : p));
    } catch (error: any) {
      setError(error.message || 'Erreur lors de la mise à jour');
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Supprimer un produit
  const deleteProduct = useCallback(async (id: number) => {
    try {
      setIsLoading(true);
      setError(null);
      
      await productsApi.deleteProduct(id);
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (error: any) {
      setError(error.message || 'Erreur lors de la suppression');
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Recherche avec debounce simple
  const setSearchTerm = useCallback((term: string) => {
    setSearchTermState(term);
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Charger les produits au montage
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Filtrer les produits selon le terme de recherche avec useMemo
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return products;
    
    return products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  const value = useMemo(() => ({
    products: filteredProducts,
    isLoading,
    error,
    searchTerm,
    createProduct,
    updateProduct,
    deleteProduct,
    loadProducts,
    setSearchTerm,
    clearError,
  }), [
    filteredProducts,
    isLoading,
    error,
    searchTerm,
    createProduct,
    updateProduct,
    deleteProduct,
    loadProducts,
    setSearchTerm,
    clearError,
  ]);

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts doit être utilisé dans ProductsProvider');
  }
  return context; 
} 