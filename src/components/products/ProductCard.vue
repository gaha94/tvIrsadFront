<script setup lang="ts">
import type { Product } from '../../types/product'
import { formatPrice } from '../../utils/formatPrice'

defineProps<{
  product: Product
}>()

const fallbackImage =
  'https://via.placeholder.com/400x300?text=Sin+imagen'
</script>

<template>
  <article class="product-card">
    <router-link :to="`/producto/${product.slug}`" class="product-card__image-link">
        <img
        :src="product.main_image || fallbackImage"
        :alt="product.name"
        class="product-card__image"
        />
    </router-link>

    <div class="product-card__body">
      <p class="product-card__meta">
        {{ product.brand?.name || 'Sin marca' }} · {{ product.category?.name || 'Sin categoría' }}
      </p>

      <router-link :to="`/producto/${product.slug}`" class="product-card__title">
        {{ product.name }}
      </router-link>

      <p class="product-card__price">
        {{ formatPrice(Number(product.price)) }}
      </p>

      <p
        class="product-card__stock"
        :class="{ 'is-in-stock': product.in_stock, 'is-out-stock': !product.in_stock }"
      >
        {{ product.in_stock ? `Stock disponible: ${product.available_stock}` : 'Sin stock' }}
      </p>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
  transition: 0.2s ease;
}

.product-card:hover {
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.product-card__image-link {
  display: block;
  background: #f8fafc;
}

.product-card__image {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
}

.product-card__body {
  padding: 14px;
}

.product-card__meta {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 8px;
}

.product-card__title {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  text-decoration: none;
  margin-bottom: 10px;
}

.product-card__price {
  font-size: 20px;
  font-weight: 700;
  color: #dc2626;
  margin-bottom: 8px;
}

.product-card__stock {
  font-size: 13px;
  font-weight: 500;
}

.is-in-stock {
  color: #15803d;
}

.is-out-stock {
  color: #b91c1c;
}
</style>