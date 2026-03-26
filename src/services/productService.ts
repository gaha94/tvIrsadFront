import { api } from './api'
import type { Product, ProductsResponse } from '../types/product'

export interface ProductQueryParams {
  search?: string
  brand_id?: number | null
  category_id?: number | null
  in_stock?: 1 | 0 | null
  sort?: string
  page?: number
}

export const productService = {
  async getProducts(params: ProductQueryParams): Promise<ProductsResponse> {
    const { data } = await api.get('/api/products', { params })
    return data
  },

  async getProductBySlug(slug: string): Promise<Product> {
    const { data } = await api.get(`/api/products/slug/${slug}`)
    return data
  },
}