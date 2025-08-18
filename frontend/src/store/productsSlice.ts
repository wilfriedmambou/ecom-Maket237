// src/store/productsSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { productsApi } from '../api/product';
import type { Product, CreateProductDto, UpdateProductDto, PaginatedResponse, ProductFilters } from '../api/types';

// État des produits
interface ProductsState {
  products: Product[];
  currentProduct: Product | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  } | null;
  filters: ProductFilters;
  isLoading: boolean;
  error: string | null;
  searchResults: Product[];
  isSearching: boolean;
}

// État initial
const initialState: ProductsState = {
  products: [],
  currentProduct: null,
  pagination: null,
  filters: {
    page: 1,
    limit: 12,
    sortBy: 'createdAt',
    sortOrder: 'DESC',
  },
  isLoading: false,
  error: null,
  searchResults: [],
  isSearching: false,
};

// Actions asynchrones
export const fetchProducts = createAsyncThunk<
  PaginatedResponse<Product>,
  ProductFilters | void,
  { rejectValue: string; state: { products: ProductsState } }
>(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productsApi.getProducts();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Erreur lors du chargement des produits');
    }
  }
);

export const fetchProduct = createAsyncThunk<
  Product,
  number,
  { rejectValue: string }
>(
  'products/fetchProduct',
  async (id, { rejectWithValue }) => {
    try {
      const product = await productsApi.getProduct(id);
      return product;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Erreur lors du chargement du produit');
    }
  }
);

export const createProduct = createAsyncThunk<
  Product,
  CreateProductDto,
  { rejectValue: string }
>(
  'products/createProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const product = await productsApi.createProduct(productData);
      return product;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Erreur lors de la création du produit');
    }
  }
);

export const updateProduct = createAsyncThunk<
  Product,
  { id: number; updates: UpdateProductDto },
  { rejectValue: string }
>(
  'products/updateProduct',
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const product = await productsApi.updateProduct(id, updates);
      return product;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Erreur lors de la mise à jour du produit');
    }
  }
);

export const deleteProduct = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>(
  'products/deleteProduct',
  async (id, { rejectWithValue }) => {
    try {
      await productsApi.deleteProduct(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Erreur lors de la suppression du produit');
    }
  }
);

export const searchProducts = createAsyncThunk<
  Product[],
  string,
  { rejectValue: string }
>(
  'products/searchProducts',
  async (term, { rejectWithValue }) => {
    try {
      const products = await productsApi.searchProducts(term);
      return products;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Erreur lors de la recherche');
    }
  }
);

// Slice Redux
const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // Actions synchrones
    setFilters: (state, action: PayloadAction<Partial<ProductFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    
    clearError: (state) => {
      state.error = null;
    },
    
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
    
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.isSearching = false;
    },
    
    // Optimistic updates
    optimisticAddProduct: (state, action: PayloadAction<Product>) => {
      state.products.unshift(action.payload);
      if (state.pagination) {
        state.pagination.total += 1;
      }
    },
    
    optimisticUpdateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
      if (state.currentProduct?.id === action.payload.id) {
        state.currentProduct = action.payload;
      }
    },
    
    optimisticDeleteProduct: (state, action: PayloadAction<number>) => {
      state.products = state.products.filter(p => p.id !== action.payload);
      if (state.currentProduct?.id === action.payload) {
        state.currentProduct = null;
      }
      if (state.pagination) {
        state.pagination.total -= 1;
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch products
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.data;
        state.pagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Erreur de chargement';
      })

    // Fetch single product
    builder
      .addCase(fetchProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentProduct = action.payload;
        state.error = null;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Erreur de chargement';
      })

    // Create product
    builder
      .addCase(createProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products.unshift(action.payload);
        if (state.pagination) {
          state.pagination.total += 1;
        }
        state.error = null;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Erreur de création';
      })

    // Update product
    builder
      .addCase(updateProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.products.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.products[index] = action.payload;
        }
        if (state.currentProduct?.id === action.payload.id) {
          state.currentProduct = action.payload;
        }
        state.error = null;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Erreur de mise à jour';
      })

    // Delete product
    builder
      .addCase(deleteProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = state.products.filter(p => p.id !== action.payload);
        if (state.currentProduct?.id === action.payload) {
          state.currentProduct = null;
        }
        if (state.pagination) {
          state.pagination.total -= 1;
        }
        state.error = null;
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Erreur de suppression';
      })

    // Search products
    builder
      .addCase(searchProducts.pending, (state) => {
        state.isSearching = true;
        state.error = null;
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.isSearching = false;
        state.searchResults = action.payload;
        state.error = null;
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.isSearching = false;
        state.error = action.payload || 'Erreur de recherche';
      });
  },
});

// Export des actions et du reducer
export const { 
  setFilters, 
  clearError, 
  clearCurrentProduct, 
  clearSearchResults,
  optimisticAddProduct,
  optimisticUpdateProduct,
  optimisticDeleteProduct,
} = productsSlice.actions;

export default productsSlice.reducer;

// Sélecteurs memoizés
export const selectProducts = (state: { products: ProductsState }) => state.products.products;
export const selectCurrentProduct = (state: { products: ProductsState }) => state.products.currentProduct;
export const selectProductsPagination = (state: { products: ProductsState }) => state.products.pagination;
export const selectProductsFilters = (state: { products: ProductsState }) => state.products.filters;
export const selectProductsLoading = (state: { products: ProductsState }) => state.products.isLoading;
export const selectProductsError = (state: { products: ProductsState }) => state.products.error;
export const selectSearchResults = (state: { products: ProductsState }) => state.products.searchResults;
export const selectIsSearching = (state: { products: ProductsState }) => state.products.isSearching;