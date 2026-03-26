<script setup lang="ts">
defineProps<{
  currentPage: number
  lastPage: number
}>()

const emit = defineEmits<{
  (e: 'change', page: number): void
}>()
</script>

<template>
  <div v-if="lastPage > 1" class="pagination">
    <button
      :disabled="currentPage <= 1"
      @click="emit('change', currentPage - 1)"
    >
      Anterior
    </button>

    <span>Página {{ currentPage }} de {{ lastPage }}</span>

    <button
      :disabled="currentPage >= lastPage"
      @click="emit('change', currentPage + 1)"
    >
      Siguiente
    </button>
  </div>
</template>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 28px;
}

.pagination button {
  padding: 10px 16px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
  background: white;
  cursor: pointer;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>