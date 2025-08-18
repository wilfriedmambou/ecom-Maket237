// src/api/products.ts
import api from './client';
import type { Product, CreateProductDto, UpdateProductDto } from './types';

export const productsApi = {
  async getProducts() {
    const { data } = await api.get('/products');
    return data;
  },

  async getProduct(id: number): Promise<Product> {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },

  async createProduct(product: CreateProductDto): Promise<Product> {
    const { data } = await api.post('/products', product);
    return data;
  },

  async updateProduct(id: number, updates: UpdateProductDto): Promise<Product> {
    const { data } = await api.patch(`/products/${id}`, updates);
    return data;
  },

  async deleteProduct(id: number): Promise<void> {
    await api.delete(`/products/${id}`);
  },

  async searchProducts(term: string): Promise<Product[]> {
    const { data } = await api.get(`/products/search?q=${encodeURIComponent(term)}`);
    return data;
  },
};