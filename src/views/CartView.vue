<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '../stores/cartStore'
import { formatPrice } from '../utils/formatPrice'

const cartStore = useCartStore()

const items = computed(() => cartStore.items)
const subtotal = computed(() => cartStore.subtotal)
</script>

<template>
  <section class="cart-page">
    <div class="cart-page__header">
      <h1>Carrito</h1>
    </div>

    <div v-if="items.length === 0" class="cart-page__empty">
      Tu carrito está vacío.
    </div>

    <div v-else class="cart-page__layout">
      <div class="cart-page__items">
        <article
          v-for="item in items"
          :key="item.id"
          class="cart-item"
        >
          <img
            :src="item.main_image || 'https://via.placeholder.com/160x120?text=Sin+imagen'"
            :alt="item.name"
            class="cart-item__image"
          />

          <div class="cart-item__info">
            <router-link :to="`/producto/${item.slug}`" class="cart-item__name">
              {{ item.name }}
            </router-link>

            <p class="cart-item__meta">
              {{ item.brand_name || 'Sin marca' }}
            </p>

            <p class="cart-item__price">
              {{ formatPrice(item.price) }}
            </p>

            <div class="cart-item__actions">
              <button @click="cartStore.decrementItem(item.id)">-</button>
              <span>{{ item.quantity }}</span>
              <button @click="cartStore.incrementItem(item.id)">+</button>
            </div>
          </div>

          <div class="cart-item__side">
            <p class="cart-item__total">
              {{ formatPrice(item.price * item.quantity) }}
            </p>

            <button
              class="cart-item__remove"
              @click="cartStore.removeItem(item.id)"
            >
              Eliminar
            </button>
          </div>
        </article>
      </div>

      <aside class="cart-summary">
        <h2>Resumen</h2>
        <div class="cart-summary__row">
          <span>Subtotal</span>
          <strong>{{ formatPrice(subtotal) }}</strong>
        </div>

        <router-link to="/checkout" class="cart-summary__button">
        Continuar compra
        </router-link>

      </aside>
    </div>
  </section>
</template>

<style scoped>
.cart-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 20px 48px;
}

.cart-page__header {
  margin-bottom: 24px;
}

.cart-page__empty {
  border: 1px dashed #d1d5db;
  border-radius: 16px;
  padding: 40px 20px;
  background: #fff;
  text-align: center;
}

.cart-page__layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
}

.cart-item {
  display: grid;
  grid-template-columns: 160px 1fr 180px;
  gap: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 16px;
  background: #fff;
  margin-bottom: 16px;
}

.cart-item__image {
  width: 100%;
  height: 120px;
  object-fit: contain;
  border-radius: 12px;
  background: #f8fafc;
}

.cart-item__name {
  text-decoration: none;
  font-weight: 700;
  color: #111827;
  display: inline-block;
  margin-bottom: 8px;
}

.cart-item__meta {
  color: #6b7280;
  margin: 0 0 8px;
}

.cart-item__price {
  font-weight: 700;
  color: #dc2626;
  margin: 0 0 12px;
}

.cart-item__actions {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.cart-item__actions button {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  background: white;
  cursor: pointer;
}

.cart-item__side {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
}

.cart-item__total {
  margin: 0;
  font-size: 18px;
  font-weight: 800;
}

.cart-item__remove {
  background: transparent;
  border: none;
  color: #b91c1c;
  font-weight: 700;
  cursor: pointer;
}

.cart-summary {
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  background: #fff;
  padding: 20px;
  height: fit-content;
}

.cart-summary h2 {
  margin: 0 0 16px;
}

.cart-summary__row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.cart-summary__button {
  width: 100%;
  min-height: 48px;
  border: none;
  border-radius: 12px;
  background: #dc2626;
  color: white;
  font-weight: 800;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 992px) {
  .cart-page__layout {
    grid-template-columns: 1fr;
  }

  .cart-item {
    grid-template-columns: 1fr;
  }

  .cart-item__side {
    align-items: flex-start;
    gap: 12px;
  }
}
</style>