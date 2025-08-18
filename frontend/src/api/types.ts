// src/api/types.ts
export interface User {
    id: number;
    name: string;
    email: string;
  }
  
  export interface Product {
    id: number;
    name: string;
    description: string;
    quantity: number;
    price: number;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface CreateProductDto {
    name: string;
    description: string;
    quantity: number;
    price: number;
  }
  
  export interface UpdateProductDto {
    name?: string;
    description?: string;
    quantity?: number;
    price?: number;
  }
  
  export interface LoginDto {
    email: string;
    password: string;
  }
  
  export interface RegisterDto {
    name: string;
    email: string;
    password: string;
  }
  
  export interface AuthResponse {
    user: User;
    access_token: string;
  }

  export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  }
  
  export interface ProductFilters {
    page: number;
    limit: number;
    sortBy: string;
    sortOrder: 'ASC' | 'DESC';
  }