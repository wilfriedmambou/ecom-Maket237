// src/components/ProductCard.tsx
import React, { useCallback, useMemo } from 'react';
import type { Product } from '../api/types';
import { Pencil, Trash2 } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
  isDeleting?: boolean;
}

export const ProductCard = React.memo<ProductCardProps>(({ 
  product, 
  onEdit, 
  onDelete, 
  isDeleting = false 
}) => {
  // Formatage du prix avec useMemo
  const formattedPrice = useMemo(() => {
    return `${product.price.toFixed(2)} €`;
  }, [product.price]);

  // Indicateur de stock avec useMemo
  const stockStatus = useMemo(() => {
    if (product.quantity === 0) return { text: 'Rupture', color: 'text-red-600' };
    if (product.quantity < 10) return { text: 'Stock faible', color: 'text-orange-600' };
    return { text: 'En stock', color: 'text-green-600' };
  }, [product.quantity]);

  // Handlers avec useCallback
  const handleEdit = useCallback(() => {
    onEdit(product);
  }, [onEdit, product]);

  const handleDelete = useCallback(() => {
    if (window.confirm(`Supprimer "${product.name}" ?`)) {
      onDelete(product.id);
    }
  }, [onDelete, product.id, product.name]);

  return (
    <div className="bg-white rounded-lg shadow p-4 border">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg truncate">{product.name}</h3>
        <span className={`text-sm ${stockStatus.color}`}>
          {stockStatus.text}
        </span>
      </div>
      
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
        {product.description}
      </p>
      
      <div className="flex justify-between items-center mb-3">
        <span className="text-xl font-bold text-blue-600">{formattedPrice}</span>
        <span className="text-sm text-gray-500">Qté: {product.quantity}</span>
      </div>
      
      <div className="flex space-x-2">
        <button
          onClick={handleEdit}
          className="flex-1 flex items-center justify-center px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
        >
          <Pencil className="h-4 w-4 mr-1" />
          Modifier
        </button>
        
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="flex-1 flex items-center justify-center px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4 mr-1" />
          {isDeleting ? 'Suppression...' : 'Supprimer'}
        </button>
      </div>
    </div>
  );
});