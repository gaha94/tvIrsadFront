import { defineStore } from 'pinia'
import { productService, type ProductQueryParams } from '../services/productService'
import type {
  Product,
  PaginationMeta,
  ProductFiltersOptions,
} from '../types/product'

export interface CatalogFilters {
  search: string
  brand_id: number | null
  category_id: number | null
  stock: 'all' | 'in_stock' | 'out_of_stock'
  sort: 'latest' | 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc'
  page: number
}

interface ProductState {
  items: Product[]
  meta: PaginationMeta | null
  filtersOptions: ProductFiltersOptions
  filters: CatalogFilters
  loading: boolean
  error: string | null

  currentProduct: Product | null
  currentProductLoading: boolean
  currentProductError: string | null
}

export const useProductStore = defineStore('products', {
  state: (): ProductState => ({
    items: [],
    meta: null,
    filtersOptions: {
      brands: [],
      categories: [],
    },
    filters: {
      search: '',
      brand_id: null,
      category_id: null,
      stock: 'all',
      sort: 'latest',
      page: 1,
    },
    loading: false,
    error: null,

    currentProduct: null,
    currentProductLoading: false,
    currentProductError: null,
  }),

  actions: {
    setFiltersFromQuery(query: Record<string, any>) {
      this.filters.search = typeof query.search === 'string' ? query.search : ''
      this.filters.brand_id = query.brand_id ? Number(query.brand_id) : null
      this.filters.category_id = query.category_id ? Number(query.category_id) : null

      if (query.stock === 'in_stock' || query.stock === 'out_of_stock') {
        this.filters.stock = query.stock
      } else {
        this.filters.stock = 'all'
      }

      const allowedSorts = ['latest', 'price_asc', 'price_desc', 'name_asc', 'name_desc']
      this.filters.sort = allowedSorts.includes(String(query.sort))
        ? (query.sort as CatalogFilters['sort'])
        : 'latest'

      this.filters.page = query.page ? Number(query.page) : 1
    },

    setFilter<K extends keyof CatalogFilters>(key: K, value: CatalogFilters[K]) {
      this.filters[key] = value
      if (key !== 'page') {
        this.filters.page = 1
      }
    },

    resetFilters() {
      this.filters = {
        search: '',
        brand_id: null,
        category_id: null,
        stock: 'all',
        sort: 'latest',
        page: 1,
      }
    },

    async fetchProducts() {
      this.loading = true
      this.error = null

      try {
        const params: ProductQueryParams = {
          search: this.filters.search || undefined,
          brand_id: this.filters.brand_id,
          category_id: this.filters.category_id,
          sort: this.filters.sort,
          page: this.filters.page,
        }

        if (this.filters.stock === 'in_stock') {
          params.in_stock = 1
        } else if (this.filters.stock === 'out_of_stock') {
          params.in_stock = 0
        }

        const response = await productService.getProducts(params)

        this.items = response.data ?? []

        this.meta = {
          current_page: response.current_page ?? 1,
          last_page: response.last_page ?? 1,
          per_page: response.per_page ?? this.items.length ?? 0,
          total: response.total ?? this.items.length ?? 0,
        }

        if (response.filters) {
          this.filtersOptions = {
            brands: response.filters.brands ?? [],
            categories: response.filters.categories ?? [],
          }
        } else {
          const brandMap = new Map<number, { id: number; name: string; slug?: string }>()
          const categoryMap = new Map<number, { id: number; name: string; slug?: string }>()

          for (const product of this.items) {
            if (product.brand?.id && !brandMap.has(product.brand.id)) {
              brandMap.set(product.brand.id, {
                id: product.brand.id,
                name: product.brand.name,
                slug: product.brand.slug,
              })
            }

            if (product.category?.id && !categoryMap.has(product.category.id)) {
              categoryMap.set(product.category.id, {
                id: product.category.id,
                name: product.category.name,
                slug: product.category.slug,
              })
            }
          }

          this.filtersOptions = {
            brands: Array.from(brandMap.values()).sort((a, b) => a.name.localeCompare(b.name)),
            categories: Array.from(categoryMap.values()).sort((a, b) => a.name.localeCompare(b.name)),
          }
        }
      } catch (error) {
        this.error = 'No se pudieron cargar los productos.'
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    async fetchProductBySlug(slug: string) {
      this.currentProductLoading = true
      this.currentProductError = null

      try {
        const response = await productService.getProductBySlug(slug)

        this.currentProduct = response?.data ?? null

        if (!this.currentProduct) {
          this.currentProductError = 'No se encontró el producto.'
        }
      } catch (error) {
        this.currentProduct = null
        this.currentProductError = 'No se pudo cargar el producto.'
        console.error(error)
      } finally {
        this.currentProductLoading = false
      }
    },

    clearCurrentProduct() {
      this.currentProduct = null
      this.currentProductError = null
      this.currentProductLoading = false
    },
  },
})