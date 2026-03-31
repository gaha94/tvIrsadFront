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
  <article
    class="product-card"
    :class="{ 'product-card--out': !product.in_stock }"
  >
    <div class="product-card__top">
      <span
        v-if="!product.in_stock"
        class="product-card__badge product-card__badge--out"
      >
        Agotado
      </span>

      <span
        v-else-if="product.available_stock <= 3"
        class="product-card__badge product-card__badge--low"
      >
        Últimas {{ product.available_stock }}
      </span>
    </div>

    <router-link
      :to="`/producto/${product.slug}`"
      class="product-card__image-link"
      :aria-label="product.name"
    >
      <img
        :src="product.main_image || fallbackImage"
        :alt="product.name"
        class="product-card__image"
      />
    </router-link>

    <div class="product-card__body">
      <p class="product-card__meta">
        <span>{{ product.brand?.name || 'Sin marca' }}</span>
        <span class="product-card__dot">•</span>
        <span>{{ product.category?.name || 'Sin categoría' }}</span>
      </p>

      <router-link
        :to="`/producto/${product.slug}`"
        class="product-card__title"
      >
        {{ product.name }}
      </router-link>

      <div class="product-card__price-wrap">
        <p class="product-card__price">
          {{ formatPrice(Number(product.price)) }}
        </p>
      </div>

      <p
        class="product-card__stock"
        :class="{
          'is-in-stock': product.in_stock && product.available_stock > 3,
          'is-low-stock': product.in_stock && product.available_stock <= 3,
          'is-out-stock': !product.in_stock
        }"
      >
        {{
          !product.in_stock
            ? 'No disponible'
            : product.available_stock <= 3
              ? `Quedan ${product.available_stock} unidad${product.available_stock === 1 ? '' : 'es'}`
              : `Stock disponible: ${product.available_stock}`
        }}
      </p>

      <div class="product-card__actions">
        <router-link
          :to="`/producto/${product.slug}`"
          class="product-card__button product-card__button--secondary"
        >
          Ver detalle
        </router-link>

        <button
          type="button"
          class="product-card__button product-card__button--primary"
          :disabled="!product.in_stock"
        >
          {{ product.in_stock ? 'Agregar' : 'Agotado' }}
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  overflow: hidden;
  background: #ffffff;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 34px rgba(15, 23, 42, 0.10);
  border-color: #d1d5db;
}

.product-card--out {
  opacity: 0.92;
}

.product-card__top {
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  z-index: 2;
  display: flex;
  justify-content: flex-start;
  pointer-events: none;
}

.product-card__badge {
  display: inline-flex;
  align-items: center;
  min-height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
}

.product-card__badge--out {
  background: #b91c1c;
  color: #ffffff;
}

.product-card__badge--low {
  background: #fef3c7;
  color: #92400e;
}

.product-card__image-link {
  display: block;
  background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  padding: 20px;
}

.product-card__image {
  width: 100%;
  height: 220px;
  object-fit: contain;
  display: block;
  transition: transform 0.28s ease;
}

.product-card:hover .product-card__image {
  transform: scale(1.03);
}

.product-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 16px 16px 18px;
}

.product-card__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0 0 10px;
  font-size: 12px;
  color: #6b7280;
}

.product-card__dot {
  opacity: 0.6;
}

.product-card__title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  min-height: 44px;
  overflow: hidden;
  text-decoration: none;
  font-size: 16px;
  line-height: 1.4;
  font-weight: 800;
  color: #111827;
  margin-bottom: 12px;
}

.product-card__title:hover {
  color: #dc2626;
}

.product-card__price-wrap {
  margin-bottom: 10px;
}

.product-card__price {
  margin: 0;
  font-size: 24px;
  line-height: 1.1;
  font-weight: 900;
  color: #dc2626;
}

.product-card__stock {
  margin: 0 0 16px;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
}

.is-in-stock {
  color: #15803d;
}

.is-low-stock {
  color: #b45309;
}

.is-out-stock {
  color: #b91c1c;
}

.product-card__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: auto;
}

.product-card__button {
  min-height: 44px;
  border-radius: 12px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.product-card__button--secondary {
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #111827;
}

.product-card__button--secondary:hover {
  background: #f9fafb;
}

.product-card__button--primary {
  border: none;
  background: linear-gradient(135deg, #dc2626, #b91c1c);
  color: #ffffff;
  box-shadow: 0 10px 22px rgba(220, 38, 38, 0.18);
}

.product-card__button--primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 14px 26px rgba(220, 38, 38, 0.24);
}

.product-card__button--primary:disabled {
  background: #e5e7eb;
  color: #6b7280;
  box-shadow: none;
  cursor: not-allowed;
}

@media (max-width: 640px) {
  .product-card {
    border-radius: 16px;
  }

  .product-card__image-link {
    padding: 16px;
  }

  .product-card__image {
    height: 180px;
  }

  .product-card__body {
    padding: 14px;
  }

  .product-card__title {
    font-size: 15px;
    min-height: 42px;
  }

  .product-card__price {
    font-size: 22px;
  }

  .product-card__actions {
    grid-template-columns: 1fr;
  }
}
</style>