<script setup lang="ts">
defineProps<{
  search: string
  sort: 'latest' | 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc'
}>()

const emit = defineEmits<{
  (e: 'update:search', value: string): void
  (e: 'update:sort', value: 'latest' | 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc'): void
}>()

function onSearchInput(event: Event) {
  emit('update:search', (event.target as HTMLInputElement).value)
}

function onSortChange(event: Event) {
  emit(
    'update:sort',
    (event.target as HTMLSelectElement).value as
      | 'latest'
      | 'price_asc'
      | 'price_desc'
      | 'name_asc'
      | 'name_desc',
  )
}
</script>

<template>
  <div class="toolbar">
    <input
      class="toolbar__search"
      type="text"
      placeholder="Buscar repuesto..."
      :value="search"
      @input="onSearchInput"
    />

    <select class="toolbar__sort" :value="sort" @change="onSortChange">
      <option value="latest">Más recientes</option>
      <option value="price_asc">Precio: menor a mayor</option>
      <option value="price_desc">Precio: mayor a menor</option>
      <option value="name_asc">Nombre A-Z</option>
      <option value="name_desc">Nombre Z-A</option>
    </select>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 12px;
  justify-content: space-between;
  flex-wrap: wrap;
}

.toolbar__search {
  flex: 1;
  min-width: 240px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 12px 14px;
}

.toolbar__sort {
  min-width: 220px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 12px 14px;
}
</style>