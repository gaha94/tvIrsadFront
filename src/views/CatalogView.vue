<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/productStore'
import ProductFilters from '../components/products/ProductFilters.vue'
import ProductGrid from '../components/products/ProductGrid.vue'
import ProductToolbar from '../components/products/ProductToolbar.vue'
import ProductPagination from '../components/products/ProductPagination.vue'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()

const products = computed(() => productStore.items)
const meta = computed(() => productStore.meta)
const loading = computed(() => productStore.loading)
const error = computed(() => productStore.error)
const filters = computed(() => productStore.filters)
const filtersOptions = computed(() => productStore.filtersOptions)

function buildQueryFromFilters() {
  return {
    search: productStore.filters.search || undefined,
    brand_id: productStore.filters.brand_id || undefined,
    category_id: productStore.filters.category_id || undefined,
    stock: productStore.filters.stock !== 'all' ? productStore.filters.stock : undefined,
    sort: productStore.filters.sort !== 'latest' ? productStore.filters.sort : undefined,
    page: productStore.filters.page > 1 ? String(productStore.filters.page) : undefined,
  }
}

async function syncRouteAndFetch() {
  productStore.setFiltersFromQuery(route.query)
  await productStore.fetchProducts()
}

async function updateUrlAndFetch() {
  await router.push({
    path: '/catalogo',
    query: buildQueryFromFilters(),
  })
}

function updateSearch(value: string) {
  productStore.setFilter('search', value)
}

function updateSort(value: 'latest' | 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc') {
  productStore.setFilter('sort', value)
}

function updateBrand(value: number | null) {
  productStore.setFilter('brand_id', value)
}

function updateCategory(value: number | null) {
  productStore.setFilter('category_id', value)
}

function updateStock(value: 'all' | 'in_stock' | 'out_of_stock') {
  productStore.setFilter('stock', value)
}

function changePage(page: number) {
  productStore.setFilter('page', page)
}

function resetFilters() {
  productStore.resetFilters()
}

watch(
  () => route.query,
  async () => {
    await syncRouteAndFetch()
  },
)

watch(
  () => ({
    search: productStore.filters.search,
    brand_id: productStore.filters.brand_id,
    category_id: productStore.filters.category_id,
    stock: productStore.filters.stock,
    sort: productStore.filters.sort,
    page: productStore.filters.page,
  }),
  async () => {
    const nextQuery = buildQueryFromFilters()
    const currentQuery = route.query

    const normalize = (obj: Record<string, any>) =>
      JSON.stringify(
        Object.keys(obj)
          .sort()
          .reduce((acc, key) => {
            if (obj[key] !== undefined) acc[key] = obj[key]
            return acc
          }, {} as Record<string, any>),
      )

    if (normalize(nextQuery) !== normalize(currentQuery as Record<string, any>)) {
      await updateUrlAndFetch()
    }
  },
  { deep: true },
)

onMounted(async () => {
  await syncRouteAndFetch()
})
</script>

<template>
  <section class="catalog">
    <div class="catalog__header">
      <h1>Catálogo de repuestos</h1>
      <p>Encuentra repuestos para camiones por marca, categoría o stock disponible.</p>
    </div>

    <div class="catalog__toolbar">
      <ProductToolbar
        :search="filters.search"
        :sort="filters.sort"
        @update:search="updateSearch"
        @update:sort="updateSort"
      />
    </div>

    <div class="catalog__layout">
      <div class="catalog__sidebar">
        <ProductFilters
          :brands="filtersOptions.brands"
          :categories="filtersOptions.categories"
          :brand-id="filters.brand_id"
          :category-id="filters.category_id"
          :stock="filters.stock"
          @update:brand-id="updateBrand"
          @update:category-id="updateCategory"
          @update:stock="updateStock"
          @reset="resetFilters"
        />
      </div>

      <div class="catalog__content">
        <div v-if="loading" class="catalog__state">Cargando productos...</div>

        <div v-else-if="error" class="catalog__state catalog__state--error">
          {{ error }}
        </div>

        <template v-else>
          <div class="catalog__results">
            <p v-if="meta">
              {{ meta.total }} producto(s) encontrados
            </p>
          </div>

          <div v-if="products.length === 0" class="catalog__state">
            No se encontraron productos con esos filtros.
          </div>

          <template v-else>
            <ProductGrid :products="products" />

            <ProductPagination
              v-if="meta"
              :current-page="meta.current_page"
              :last-page="meta.last_page"
              @change="changePage"
            />
          </template>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.catalog {
  padding: 32px 20px;
  max-width: 1280px;
  margin: 0 auto;
}

.catalog__header {
  margin-bottom: 24px;
}

.catalog__header h1 {
  margin: 0 0 8px;
  font-size: 32px;
}

.catalog__header p {
  margin: 0;
  color: #4b5563;
}

.catalog__toolbar {
  margin-bottom: 24px;
}

.catalog__layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
}

.catalog__content {
  min-width: 0;
}

.catalog__results {
  margin-bottom: 16px;
  color: #374151;
  font-weight: 500;
}

.catalog__state {
  padding: 40px 20px;
  text-align: center;
  border: 1px dashed #d1d5db;
  border-radius: 14px;
  background: #fff;
}

.catalog__state--error {
  color: #b91c1c;
}

@media (max-width: 992px) {
  .catalog__layout {
    grid-template-columns: 1fr;
  }

  .catalog__sidebar {
    order: 2;
  }

  .catalog__content {
    order: 1;
  }
}
</style>