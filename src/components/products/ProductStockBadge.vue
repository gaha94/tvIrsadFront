<script setup lang="ts">
const props = defineProps<{
  inStock: boolean
  availableStock: number
}>()

function getLabel() {
  if (!props.inStock || props.availableStock <= 0) return 'Sin stock'
  if (props.availableStock <= 3) return `Últimas unidades (${props.availableStock})`
  return `En stock (${props.availableStock})`
}
</script>

<template>
  <span
    class="stock-badge"
    :class="{
      'is-in-stock': inStock && availableStock > 3,
      'is-low-stock': inStock && availableStock > 0 && availableStock <= 3,
      'is-out-stock': !inStock || availableStock <= 0,
    }"
  >
    {{ getLabel() }}
  </span>
</template>

<style scoped>
.stock-badge {
  display: inline-flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
}

.is-in-stock {
  background: #ecfdf5;
  color: #15803d;
}

.is-low-stock {
  background: #fff7ed;
  color: #c2410c;
}

.is-out-stock {
  background: #fef2f2;
  color: #b91c1c;
}
</style>