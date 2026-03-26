<script setup lang="ts">
import { formatPrice } from '../../utils/formatPrice'

const props = defineProps<{
  price: string | number
  salePrice?: string | number | null
}>()

const numericPrice = Number(props.price || 0)
const numericSalePrice =
  props.salePrice !== null && props.salePrice !== undefined
    ? Number(props.salePrice)
    : null
</script>

<template>
  <div class="product-price">
    <template v-if="numericSalePrice !== null && numericSalePrice < numericPrice">
      <p class="product-price__old">
        {{ formatPrice(numericPrice) }}
      </p>
      <p class="product-price__current">
        {{ formatPrice(numericSalePrice) }}
      </p>
    </template>

    <template v-else>
      <p class="product-price__current">
        {{ formatPrice(numericPrice) }}
      </p>
    </template>
  </div>
</template>

<style scoped>
.product-price__old {
  margin: 0 0 4px;
  color: #6b7280;
  text-decoration: line-through;
  font-size: 16px;
}

.product-price__current {
  margin: 0;
  font-size: 34px;
  line-height: 1.1;
  font-weight: 800;
  color: #dc2626;
}
</style>