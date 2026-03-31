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
      <div>
        <p class="filters__eyebrow">Explora el catálogo</p>
        <h3 class="filters__title">Filtros</h3>
      </div>

      <button
        type="button"
        class="filters__reset"
        @click="emit('reset')"
      >
        Limpiar
      </button>
    </div>

    <div class="filters__body">
      <div class="filters__group">
        <label class="filters__label">Marca</label>
        <div class="filters__control">
          <select :value="brandId ?? ''" @change="onBrandChange">
            <option value="">Todas</option>
            <option
              v-for="brand in props.brands"
              :key="brand.id"
              :value="brand.id"
            >
              {{ brand.name }}
            </option>
          </select>
        </div>
      </div>

      <div class="filters__group">
        <label class="filters__label">Categoría</label>
        <div class="filters__control">
          <select :value="categoryId ?? ''" @change="onCategoryChange">
            <option value="">Todas</option>
            <option
              v-for="category in props.categories"
              :key="category.id"
              :value="category.id"
            >
              {{ category.name }}
            </option>
          </select>
        </div>
      </div>

      <div class="filters__group">
        <label class="filters__label">Disponibilidad</label>
        <div class="filters__control">
          <select :value="stock" @change="onStockChange">
            <option value="all">Todos</option>
            <option value="in_stock">Con stock</option>
            <option value="out_of_stock">Sin stock</option>
          </select>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.filters {
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 18px;
  background: #ffffff;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
}

.filters__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 14px;
  margin-bottom: 16px;
  border-bottom: 1px solid #f1f5f9;
}

.filters__eyebrow {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #6b7280;
}

.filters__title {
  margin: 0;
  font-size: 22px;
  line-height: 1.1;
  font-weight: 900;
  color: #111827;
}

.filters__reset {
  border: none;
  background: #fef2f2;
  color: #b91c1c;
  min-height: 38px;
  padding: 0 14px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 800;
  transition: all 0.2s ease;
}

.filters__reset:hover {
  background: #fee2e2;
  transform: translateY(-1px);
}

.filters__body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.filters__group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filters__label {
  font-size: 14px;
  font-weight: 800;
  color: #111827;
}

.filters__control {
  position: relative;
}

.filters__control::after {
  content: '⌄';
  position: absolute;
  top: 50%;
  right: 14px;
  transform: translateY(-50%);
  pointer-events: none;
  font-size: 14px;
  color: #6b7280;
}

.filters__group select {
  width: 100%;
  appearance: none;
  border: 1px solid #d1d5db;
  border-radius: 14px;
  padding: 12px 40px 12px 14px;
  background: #ffffff;
  color: #111827;
  font-size: 14px;
  font-weight: 600;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.filters__group select:hover {
  border-color: #9ca3af;
  background: #fcfcfd;
}

.filters__group select:focus {
  border-color: #dc2626;
  box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.10);
}

@media (max-width: 768px) {
  .filters {
    padding: 16px;
    border-radius: 16px;
  }

  .filters__header {
    margin-bottom: 14px;
    padding-bottom: 12px;
  }

  .filters__title {
    font-size: 20px;
  }

  .filters__reset {
    min-height: 36px;
    padding: 0 12px;
    font-size: 13px;
  }

  .filters__group select {
    padding: 11px 38px 11px 12px;
  }
}
</style>