// src/hooks/useReduxProducts.ts
import { useCallback, useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../store/index';
import {
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    clearError,
    searchProducts,
  } from '../store/productsSlice';

import type { CreateProductDto, UpdateProductDto } from '../api/types';

export function useReduxProducts() {
  const dispatch = useAppDispatch();
  const { products: allProducts, isLoading, error, searchTerm } = useAppSelector((state: any) => state.products);

  // Filtrer les produits avec useMemo
  const products = useMemo(() => {
    if (!searchTerm?.trim()) return allProducts || [];
    
    return (allProducts || []).filter((product: any) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allProducts, searchTerm]);

  // Charger les produits
  const loadProducts = useCallback(async () => {
    try {
      await (dispatch as any)(fetchProducts()).unwrap();
    } catch (error: any) {
      // Error handling is done in the slice
    }
  }, [dispatch]);

  // Créer un produit
  const createProductAction = useCallback(async (data: CreateProductDto) => {
    try {
      dispatch(createProduct(data));
    } catch (error: any) {
      throw error;
    }
  }, [dispatch]);

  // Mettre à jour un produit
  const editProduct = useCallback(async (id: number, data: UpdateProductDto) => {
    try {
      dispatch(updateProduct({ id, updates: data }));
    } catch (error: any) {
      throw error;
    }
  }, [dispatch]);

  // Supprimer un produit
  const deleteProductAction = useCallback(async (id: number) => {
    try {
      dispatch(deleteProduct(id));
    } catch (error: any) {
      throw error;
    }
  }, [dispatch]);

  // Recherche
  const setSearchTerm = useCallback((term: string) => {
    if (term.trim()) {
      dispatch(searchProducts(term));
    }
  }, [dispatch]);

  // Clear error
  const clearProductsError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Charger les produits au montage
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return {
    products,
    isLoading,
    error,
    searchTerm,
    loadProducts,
    createProduct: createProductAction,
    updateProduct: editProduct,
    deleteProduct: deleteProductAction,
    setSearchTerm,
    clearError: clearProductsError,
  };
}