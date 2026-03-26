export interface Brand {
  id: number
  name: string
  slug?: string
}

export interface Category {
  id: number
  name: string
  slug?: string
}

export interface Product {
  id: number
  code: string
  name: string
  slug: string
  description?: string
  short_description?: string
  price: string | number
  sale_price?: string | number | null
  is_featured?: boolean
  is_active?: boolean
  stock_total: number
  reserved_stock_total?: number
  available_stock: number
  in_stock: boolean
  brand?: Brand | null
  category?: Category | null
  main_image?: string | null
  created_at?: string
  updated_at?: string
}

export interface PaginationMeta {
  current_page: number
  last_page: number
  per_page: number
  total: number
}

export interface ProductFiltersOptions {
  brands: Brand[]
  categories: Category[]
}

export interface ProductsResponse {
  current_page: number
  data: Product[]
  last_page: number
  per_page: number
  total: number
  filters?: ProductFiltersOptions
}