// src/components/ProductForm.tsx
import React, { useState, useCallback, useMemo } from 'react';
import type { Product, CreateProductDto, UpdateProductDto } from '../api/types';

interface ProductFormProps {
  product?: Product;
  onSubmit: (data: CreateProductDto | UpdateProductDto) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
}

export const ProductForm = React.memo<ProductFormProps>(({ 
  product, 
  onSubmit, 
  onCancel, 
  isLoading 
}) => {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    description: product?.description || '',
    quantity: product?.quantity || 0,
    price: product?.price || 0,
  });

  // Validation avec useMemo
  const isValid = useMemo(() => {
    return formData.name.trim().length >= 2 && 
           formData.description.trim().length >= 5 && 
           formData.quantity >= 0 && 
           formData.price > 0;
  }, [formData]);

  // Gestion des changements avec useCallback
  const handleChange = useCallback((field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  // Soumission avec useCallback
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Erreur soumission:', error);
    }
  }, [formData, isValid, onSubmit]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">
          {product ? 'Modifier le produit' : 'Nouveau produit'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Nom du produit"
            value={formData.name}
            onChange={handleChange('name')}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
            required
          />
          
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={handleChange('description')}
            rows={3}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
            required
          />
          
          <input
            type="number"
            placeholder="Quantité"
            value={formData.quantity}
            onChange={handleChange('quantity')}
            min="0"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
            required
          />
          
          <input
            type="number"
            placeholder="Prix (€)"
            value={formData.price}
            onChange={handleChange('price')}
            min="0"
            step="0.01"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
            required
          />
          
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="flex-1 px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={!isValid || isLoading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {isLoading ? 'Sauvegarde...' : (product ? 'Modifier' : 'Créer')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});