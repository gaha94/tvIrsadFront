<script setup lang="ts">
import type { Brand, Category } from '../../types/product'

const props = defineProps<{
  brands: Brand[]
  categories: Category[]
  brandId: number | null
  categoryId: number | null
  stock: 'all' | 'in_stock' | 'out_of_stock'
}>()

const emit = defineEmits<{
  (e: 'update:brandId', value: number | null): void
  (e: 'update:categoryId', value: number | null): void
  (e: 'update:stock', value: 'all' | 'in_stock' | 'out_of_stock'): void
  (e: 'reset'): void
}>()

function onBrandChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value
  emit('update:brandId', value ? Number(value) : null)
}

function onCategoryChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value
  emit('update:categoryId', value ? Number(value) : null)
}

function onStockChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value as 'all' | 'in_stock' | 'out_of_stock'
  emit('update:stock', value)
}
</script>

<template>
  <aside class="filters">
    <div class="filters__header">
      <h3>Filtros</h3>
      <button type="button" class="filters__reset" @click="emit('reset')">
        Limpiar
      </button>
    </div>

    <div class="filters__group">
      <label>Marca</label>
      <select :value="brandId ?? ''" @change="onBrandChange">
        <option value="">Todas</option>
        <option v-for="brand in props.brands" :key="brand.id" :value="brand.id">
          {{ brand.name }}
        </option>
      </select>
    </div>

    <div class="filters__group">
      <label>Categoría</label>
      <select :value="categoryId ?? ''" @change="onCategoryChange">
        <option value="">Todas</option>
        <option v-for="category in props.categories" :key="category.id" :value="category.id">
          {{ category.name }}
        </option>
      </select>
    </div>

    <div class="filters__group">
      <label>Stock</label>
      <select :value="stock" @change="onStockChange">
        <option value="all">Todos</option>
        <option value="in_stock">Con stock</option>
        <option value="out_of_stock">Sin stock</option>
      </select>
    </div>
  </aside>
</template>

<style scoped>
.filters {
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 16px;
  background: #fff;
}

.filters__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.filters__header h3 {
  margin: 0;
  font-size: 18px;
}

.filters__reset {
  border: none;
  background: transparent;
  color: #dc2626;
  cursor: pointer;
  font-weight: 600;
}

.filters__group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 14px;
}

.filters__group label {
  font-size: 14px;
  font-weight: 600;
}

.filters__group select {
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 10px 12px;
}
</style>