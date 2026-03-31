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
    <header class="cart-page__header">
      <div>
        <p class="cart-page__eyebrow">Tu compra</p>
        <h1 class="cart-page__title">Carrito</h1>
        <p class="cart-page__subtitle">
          Revisa tus productos antes de continuar con el pago
        </p>
      </div>
    </header>

    <div v-if="items.length === 0" class="cart-page__empty">
      <div class="cart-page__empty-icon">🛒</div>
      <h2 class="cart-page__empty-title">Tu carrito está vacío</h2>
      <p class="cart-page__empty-text">
        Agrega productos al carrito para continuar con tu compra.
      </p>

      <router-link to="/catalogo" class="cart-page__empty-button">
        Ir al catálogo
      </router-link>
    </div>

    <div v-else class="cart-page__layout">
      <div class="cart-page__items">
        <article
          v-for="item in items"
          :key="item.id"
          class="cart-item"
        >
          <div class="cart-item__image-wrap">
            <img
              :src="item.main_image || 'https://via.placeholder.com/160x120?text=Sin+imagen'"
              :alt="item.name"
              class="cart-item__image"
            />
          </div>

          <div class="cart-item__info">
            <div class="cart-item__top">
              <div>
                <router-link :to="`/producto/${item.slug}`" class="cart-item__name">
                  {{ item.name }}
                </router-link>

                <p class="cart-item__meta">
                  {{ item.brand_name || 'Sin marca' }}
                </p>
              </div>

              <button
                class="cart-item__remove cart-item__remove--mobile"
                @click="cartStore.removeItem(item.id)"
              >
                Eliminar
              </button>
            </div>

            <div class="cart-item__status">
              <span
                class="cart-item__stock"
                :class="{
                  'cart-item__stock--low': item.available_stock > 0 && item.available_stock <= 3,
                  'cart-item__stock--out': item.available_stock <= 0
                }"
              >
                {{
                  item.available_stock <= 0
                    ? 'Agotado'
                    : item.available_stock <= 3
                      ? `Últimas ${item.available_stock} unidades`
                      : 'En stock'
                }}
              </span>
            </div>

            <div class="cart-item__bottom">
              <div class="cart-item__pricing">
                <p class="cart-item__price">
                  {{ formatPrice(item.price) }}
                </p>
                <p class="cart-item__unit-label">
                  Precio unitario
                </p>
              </div>

              <div class="cart-item__controls">
                <div class="cart-qty">
                  <button
                    type="button"
                    class="cart-qty__btn"
                    @click="cartStore.decrementItem(item.id)"
                    aria-label="Disminuir cantidad"
                  >
                    −
                  </button>

                  <span class="cart-qty__value">{{ item.quantity }}</span>

                  <button
                    type="button"
                    class="cart-qty__btn"
                    @click="cartStore.incrementItem(item.id)"
                    :disabled="item.quantity >= item.available_stock"
                    aria-label="Aumentar cantidad"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="cart-item__side">
            <div class="cart-item__summary">
              <p class="cart-item__total-label">Subtotal</p>
              <p class="cart-item__total">
                {{ formatPrice(item.price * item.quantity) }}
              </p>
            </div>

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
        <div class="cart-summary__header">
          <h2>Resumen</h2>
          <p>{{ items.length }} {{ items.length === 1 ? 'producto' : 'productos' }}</p>
        </div>

        <div class="cart-summary__card">
          <div class="cart-summary__row">
            <span>Subtotal</span>
            <strong>{{ formatPrice(subtotal) }}</strong>
          </div>

          <div class="cart-summary__row cart-summary__row--muted">
            <span>Envío</span>
            <span>Se calcula al finalizar</span>
          </div>

          <div class="cart-summary__divider" />

          <div class="cart-summary__row cart-summary__row--total">
            <span>Total estimado</span>
            <strong>{{ formatPrice(subtotal) }}</strong>
          </div>

          <p class="cart-summary__hint">
            Los precios y disponibilidad pueden cambiar antes de completar el pago.
          </p>
        </div>

        <div class="cart-summary__info">
          <p>🔒 Compra segura</p>
          <p>🚚 Envío calculado en checkout</p>
        </div>

        <div class="cart-summary__actions">
          <router-link to="/catalogo" class="cart-summary__secondary">
            Seguir comprando
          </router-link>

          <router-link to="/checkout" class="cart-summary__button">
            Continuar compra
          </router-link>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.cart-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 20px 56px;
}

.cart-page__header {
  margin-bottom: 28px;
}

.cart-page__eyebrow {
  margin: 0 0 6px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #6b7280;
}

.cart-page__title {
  margin: 0 0 8px;
  font-size: 36px;
  line-height: 1.05;
  font-weight: 900;
  color: #111827;
}

.cart-page__subtitle {
  margin: 0;
  color: #6b7280;
  font-size: 15px;
  line-height: 1.5;
}

.cart-page__empty {
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  padding: 56px 24px;
  background: #ffffff;
  text-align: center;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.04);
}

.cart-page__empty-icon {
  width: 84px;
  height: 84px;
  margin: 0 auto 18px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #f8fafc;
  font-size: 34px;
}

.cart-page__empty-title {
  margin: 0 0 10px;
  font-size: 24px;
  color: #111827;
  font-weight: 900;
}

.cart-page__empty-text {
  max-width: 420px;
  margin: 0 auto 22px;
  color: #6b7280;
  line-height: 1.6;
}

.cart-page__empty-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 20px;
  border-radius: 14px;
  background: linear-gradient(135deg, #dc2626, #b91c1c);
  color: #ffffff;
  text-decoration: none;
  font-weight: 800;
  box-shadow: 0 10px 24px rgba(220, 38, 38, 0.2);
}

.cart-page__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 24px;
  align-items: start;
}

.cart-page__items {
  min-width: 0;
}

.cart-item {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr) 170px;
  gap: 18px;
  border: 1px solid #e5e7eb;
  border-radius: 22px;
  padding: 18px;
  background: #ffffff;
  margin-bottom: 16px;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.cart-item:hover {
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.06);
  transform: translateY(-2px);
}

.cart-item__image-wrap {
  width: 100%;
  height: 120px;
  border-radius: 16px;
  background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #f1f5f9;
  overflow: hidden;
  display: grid;
  place-items: center;
}

.cart-item__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cart-item__info {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.cart-item__top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.cart-item__name {
  text-decoration: none;
  font-weight: 800;
  font-size: 18px;
  line-height: 1.35;
  color: #111827;
  display: inline-block;
  margin-bottom: 8px;
}

.cart-item__name:hover {
  color: #dc2626;
}

.cart-item__meta {
  color: #6b7280;
  margin: 0;
  font-size: 14px;
}

.cart-item__status {
  margin: 14px 0 16px;
}

.cart-item__stock {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  background: #dcfce7;
  color: #15803d;
  font-size: 12px;
  font-weight: 800;
}

.cart-item__stock--low {
  background: #fef3c7;
  color: #b45309;
}

.cart-item__stock--out {
  background: #fee2e2;
  color: #b91c1c;
}

.cart-item__bottom {
  margin-top: auto;
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 16px;
}

.cart-item__price {
  margin: 0 0 4px;
  font-size: 22px;
  font-weight: 900;
  color: #dc2626;
  line-height: 1.1;
}

.cart-item__unit-label {
  margin: 0;
  font-size: 13px;
  color: #6b7280;
}

.cart-item__controls {
  flex-shrink: 0;
}

.cart-qty {
  display: inline-flex;
  align-items: center;
  border: 1px solid #d1d5db;
  border-radius: 14px;
  overflow: hidden;
  background: #ffffff;
}

.cart-qty__btn {
  width: 38px;
  height: 38px;
  border: none;
  background: #ffffff;
  cursor: pointer;
  font-size: 18px;
  font-weight: 800;
  color: #111827;
  transition: background 0.2s ease, transform 0.1s ease;
}

.cart-qty__btn:hover {
  background: #f3f4f6;
}

.cart-qty__btn:active {
  transform: scale(0.96);
}

.cart-qty__btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.cart-qty__value {
  width: 42px;
  text-align: center;
  font-size: 14px;
  font-weight: 800;
  color: #111827;
}

.cart-item__side {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
}

.cart-item__summary {
  text-align: right;
}

.cart-item__total-label {
  margin: 0 0 6px;
  font-size: 13px;
  color: #6b7280;
}

.cart-item__total {
  margin: 0;
  font-size: 24px;
  font-weight: 900;
  color: #111827;
  line-height: 1.1;
}

.cart-item__remove {
  border: none;
  background: transparent;
  color: #b91c1c;
  font-weight: 800;
  cursor: pointer;
  font-size: 14px;
  padding: 0;
}

.cart-item__remove--mobile {
  display: none;
}

.cart-summary {
  position: sticky;
  top: 96px;
}

.cart-summary__header {
  margin-bottom: 14px;
}

.cart-summary__header h2 {
  margin: 0 0 6px;
  font-size: 24px;
  color: #111827;
}

.cart-summary__header p {
  margin: 0;
  color: #6b7280;
  font-size: 14px;
}

.cart-summary__card {
  border: 1px solid #e5e7eb;
  border-radius: 22px;
  background: #ffffff;
  padding: 20px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.04);
  margin-bottom: 16px;
}

.cart-summary__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  font-size: 15px;
  color: #111827;
}

.cart-summary__row strong {
  font-size: 20px;
  font-weight: 900;
}

.cart-summary__row--muted {
  color: #6b7280;
  font-size: 14px;
}

.cart-summary__row--total {
  margin-bottom: 10px;
}

.cart-summary__row--total strong {
  font-size: 24px;
}

.cart-summary__divider {
  height: 1px;
  background: #f1f5f9;
  margin: 14px 0;
}

.cart-summary__hint {
  margin: 0;
  color: #6b7280;
  font-size: 12px;
  line-height: 1.5;
}

.cart-summary__info {
  margin-bottom: 16px;
}

.cart-summary__info p {
  margin: 0 0 6px;
  font-size: 13px;
  color: #6b7280;
}

.cart-summary__info p:last-child {
  margin-bottom: 0;
}

.cart-summary__actions {
  display: grid;
  gap: 12px;
}

.cart-summary__secondary,
.cart-summary__button {
  min-height: 50px;
  border-radius: 14px;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  transition: all 0.2s ease;
}

.cart-summary__secondary {
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #111827;
}

.cart-summary__secondary:hover {
  background: #f9fafb;
}

.cart-summary__button {
  border: none;
  background: linear-gradient(135deg, #dc2626, #b91c1c);
  color: white;
  box-shadow: 0 12px 26px rgba(220, 38, 38, 0.22);
}

.cart-summary__button:hover {
  transform: translateY(-1px);
  box-shadow: 0 16px 30px rgba(220, 38, 38, 0.28);
}

@media (max-width: 1100px) {
  .cart-page__layout {
    grid-template-columns: 1fr;
  }

  .cart-summary {
    position: static;
  }
}

@media (max-width: 768px) {
  .cart-page {
    padding: 24px 16px 44px;
  }

  .cart-page__title {
    font-size: 30px;
  }

  .cart-item {
    grid-template-columns: 1fr;
    padding: 16px;
    border-radius: 18px;
  }

  .cart-item__image-wrap {
    height: 180px;
  }

  .cart-item__top {
    align-items: flex-start;
  }

  .cart-item__bottom {
    flex-direction: column;
    align-items: flex-start;
  }

  .cart-item__side {
    align-items: flex-start;
  }

  .cart-item__summary {
    text-align: left;
  }

  .cart-item__remove {
    display: none;
  }

  .cart-item__remove--mobile {
    display: inline-block;
  }
}

@media (max-width: 520px) {
  .cart-page__empty {
    padding: 42px 18px;
    border-radius: 20px;
  }

  .cart-page__empty-title {
    font-size: 22px;
  }

  .cart-summary__card {
    border-radius: 18px;
    padding: 18px;
  }
}
</style>