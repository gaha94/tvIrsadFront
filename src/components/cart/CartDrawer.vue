<script setup lang="ts">
import { computed, watch, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cartStore'
import { useUiStore } from '../../stores/uiStore'
import { formatPrice } from '../../utils/formatPrice'

const cartStore = useCartStore()
const uiStore = useUiStore()
const router = useRouter()

const isOpen = computed(() => uiStore.isCartDrawerOpen)
const items = computed(() => cartStore.items)
const subtotal = computed(() => cartStore.subtotal)
const itemCount = computed(() => cartStore.itemCount)

function closeDrawer() {
  uiStore.closeCartDrawer()
}

function goToCart() {
  uiStore.closeCartDrawer()
  router.push('/carrito')
}

watch(
  () => uiStore.isCartDrawerOpen,
  (isOpenNow) => {
    if (isOpenNow) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  },
)
onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <transition name="cart-overlay">
      <div
        v-if="isOpen"
        class="cart-overlay"
        @click="closeDrawer"
      />
    </transition>

    <transition name="cart-panel">
      <aside
        v-if="isOpen"
        class="cart-drawer"
        aria-label="Carrito de compras"
      >
        <!-- HEADER -->
        <header class="cart-header">
          <div class="cart-header__content">
            <div class="cart-header__title-wrap">
              <h2 class="cart-header__title">Tu carrito</h2>
              <span class="cart-header__badge">
                {{ itemCount }} {{ itemCount === 1 ? 'producto' : 'productos' }}
              </span>
            </div>

            <p class="cart-header__subtitle">
              Revisa tus productos antes de continuar con la compra
            </p>
          </div>

          <button
            type="button"
            class="cart-header__close"
            @click="closeDrawer"
            aria-label="Cerrar carrito"
          >
            ✕
          </button>
        </header>

        <!-- EMPTY STATE -->
        <section v-if="items.length === 0" class="cart-empty">
          <div class="cart-empty__icon">🛒</div>
          <h3 class="cart-empty__title">Tu carrito está vacío</h3>
          <p class="cart-empty__text">
            Agrega productos para comenzar tu compra.
          </p>

          <button
            type="button"
            class="cart-empty__button"
            @click="closeDrawer"
          >
            Seguir comprando
          </button>
        </section>

        <!-- CONTENT -->
        <template v-else>
          <section class="cart-body">
            <article
              v-for="item in items"
              :key="item.id"
              class="cart-item"
            >
              <div class="cart-item__image-wrap">
                <img
                  :src="item.main_image || 'https://via.placeholder.com/160x160?text=Sin+imagen'"
                  :alt="item.name"
                  class="cart-item__image"
                />
              </div>

              <div class="cart-item__main">
                <div class="cart-item__top">
                  <router-link
                    :to="`/producto/${item.slug}`"
                    class="cart-item__name"
                    @click="closeDrawer"
                  >
                    {{ item.name }}
                  </router-link>

                  <button
                    type="button"
                    class="cart-item__remove cart-item__remove--mobile"
                    @click="cartStore.removeItem(item.id)"
                  >
                    Eliminar
                  </button>
                </div>

                <p class="cart-item__brand">
                  {{ item.brand_name || 'Sin marca' }}
                </p>

                <div class="cart-item__meta">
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
                    <p class="cart-item__unit-price">
                      {{ formatPrice(item.price) }}
                    </p>
                    <p class="cart-item__subtotal">
                      Subtotal: {{ formatPrice(item.price * item.quantity) }}
                    </p>
                  </div>

                  <div class="cart-item__actions">
                    <div class="cart-qty" aria-label="Cantidad del producto">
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

                    <button
                      type="button"
                      class="cart-item__remove"
                      @click="cartStore.removeItem(item.id)"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </section>

          <!-- FOOTER -->
          <footer class="cart-footer">
            <div class="cart-footer__info">
              <p class="cart-footer__trust">🔒 Compra segura</p>
              <p class="cart-footer__shipping">🚚 Envío calculado al finalizar la compra</p>
            </div>

            <div class="cart-summary">
              <div class="cart-summary__row">
                <span>Subtotal</span>
                <strong>{{ formatPrice(subtotal) }}</strong>
              </div>

              <p class="cart-summary__hint">
                Los precios y disponibilidad pueden actualizarse antes del pago.
              </p>
            </div>

            <div class="cart-footer__actions">
              <button
                type="button"
                class="cart-btn cart-btn--secondary"
                @click="closeDrawer"
              >
                Seguir comprando
              </button>

              <button
                type="button"
                class="cart-btn cart-btn--primary"
                @click="goToCart"
              >
                Ver carrito
              </button>
            </div>
          </footer>
        </template>
      </aside>
    </transition>
  </Teleport>
</template>

<style scoped>
:root {
  --cart-text: #111827;
  --cart-text-soft: #6b7280;
  --cart-border: #e5e7eb;
  --cart-border-soft: #f1f5f9;
  --cart-bg-soft: #f8fafc;
  --cart-bg-muted: #f3f4f6;
  --cart-danger: #dc2626;
  --cart-danger-dark: #b91c1c;
  --cart-success: #15803d;
  --cart-warning: #b45309;
  --cart-shadow: -12px 0 36px rgba(15, 23, 42, 0.18);
}

.cart-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(3px);
  z-index: 9998;
}

.cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(480px, 100%);
  height: 100vh;
  background: #ffffff;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  box-shadow: var(--cart-shadow);
}

/* HEADER */
.cart-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 20px 18px;
  border-bottom: 1px solid var(--cart-border);
  background: #fff;
}

.cart-header__content {
  min-width: 0;
}

.cart-header__title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.cart-header__title {
  margin: 0;
  font-size: 24px;
  line-height: 1.1;
  color: var(--cart-text);
  font-weight: 800;
}

.cart-header__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  background: #fee2e2;
  color: var(--cart-danger-dark);
  font-size: 12px;
  font-weight: 800;
}

.cart-header__subtitle {
  margin: 0;
  color: var(--cart-text-soft);
  font-size: 14px;
  line-height: 1.45;
}

.cart-header__close {
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border: 1px solid var(--cart-border);
  background: #fff;
  border-radius: 14px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 800;
  color: var(--cart-text);
  transition: all 0.2s ease;
}

.cart-header__close:hover {
  background: var(--cart-bg-muted);
}

/* EMPTY */
.cart-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 32px 24px;
}

.cart-empty__icon {
  width: 76px;
  height: 76px;
  border-radius: 999px;
  background: var(--cart-bg-soft);
  display: grid;
  place-items: center;
  font-size: 32px;
  margin-bottom: 18px;
}

.cart-empty__title {
  margin: 0 0 8px;
  font-size: 22px;
  color: var(--cart-text);
}

.cart-empty__text {
  margin: 0 0 20px;
  color: var(--cart-text-soft);
  line-height: 1.5;
  max-width: 280px;
}

.cart-empty__button {
  min-height: 48px;
  padding: 0 20px;
  border: none;
  border-radius: 14px;
  background: var(--cart-text);
  color: #fff;
  font-weight: 800;
  cursor: pointer;
}

/* BODY */
.cart-body {
  flex: 1;
  overflow-y: auto;
  padding: 14px 20px 120px;
  background: #fff;
}

.cart-item {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px solid var(--cart-border-soft);
  transition: background 0.2s ease;
}

.cart-item:hover {
  background: #fcfcfd;
}

.cart-item__image-wrap {
  width: 96px;
  height: 96px;
  border-radius: 16px;
  background: var(--cart-bg-soft);
  border: 1px solid var(--cart-border-soft);
  display: grid;
  place-items: center;
  overflow: hidden;
}

.cart-item__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cart-item__main {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.cart-item__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.cart-item__name {
  text-decoration: none;
  color: var(--cart-text);
  font-weight: 800;
  line-height: 1.35;
  font-size: 15px;
}

.cart-item__name:hover {
  color: var(--cart-danger);
}

.cart-item__brand {
  margin: 6px 0 8px;
  color: var(--cart-text-soft);
  font-size: 13px;
}

.cart-item__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.cart-item__stock {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  background: #dcfce7;
  color: var(--cart-success);
  font-size: 12px;
  font-weight: 800;
}

.cart-item__stock--low {
  background: #fef3c7;
  color: var(--cart-warning);
}

.cart-item__stock--out {
  background: #fee2e2;
  color: var(--cart-danger-dark);
}

.cart-item__bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  margin-top: auto;
}

.cart-item__pricing {
  min-width: 0;
}

.cart-item__unit-price {
  margin: 0 0 4px;
  font-size: 18px;
  font-weight: 900;
  color: var(--cart-danger);
}

.cart-item__subtotal {
  margin: 0;
  color: var(--cart-text-soft);
  font-size: 13px;
}

.cart-item__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.cart-item__remove {
  border: none;
  background: transparent;
  color: var(--cart-danger-dark);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
  transition: opacity 0.2s ease;
}

.cart-item__remove:hover {
  opacity: 0.8;
}

.cart-item__remove--mobile {
  display: none;
}

/* QTY */
.cart-qty {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--cart-border);
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
}

.cart-qty__btn {
  width: 38px;
  height: 38px;
  border: none;
  background: #fff;
  cursor: pointer;
  font-size: 18px;
  font-weight: 800;
  color: var(--cart-text);
  transition: background 0.2s ease, transform 0.1s ease;
}

.cart-qty__btn:hover {
  background: var(--cart-bg-muted);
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
  font-weight: 800;
  color: var(--cart-text);
  font-size: 14px;
}

/* FOOTER */
.cart-footer {
  position: sticky;
  bottom: 0;
  border-top: 1px solid var(--cart-border);
  background: #fff;
  padding: 18px 20px 20px;
  box-shadow: 0 -8px 24px rgba(15, 23, 42, 0.06);
}

.cart-footer__info {
  margin-bottom: 14px;
}

.cart-footer__trust,
.cart-footer__shipping {
  margin: 0;
  font-size: 13px;
  color: var(--cart-text-soft);
  line-height: 1.45;
}

.cart-footer__trust {
  margin-bottom: 4px;
}

.cart-summary {
  padding: 14px 16px;
  border-radius: 16px;
  background: var(--cart-bg-soft);
  border: 1px solid var(--cart-border-soft);
  margin-bottom: 16px;
}

.cart-summary__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 6px;
  color: var(--cart-text);
}

.cart-summary__row strong {
  font-size: 22px;
  font-weight: 900;
}

.cart-summary__hint {
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: var(--cart-text-soft);
}

.cart-footer__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.cart-btn {
  min-height: 50px;
  border-radius: 14px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 14px;
}

.cart-btn--secondary {
  border: 1px solid var(--cart-border);
  background: #fff;
  color: var(--cart-text);
}

.cart-btn--secondary:hover {
  background: var(--cart-bg-muted);
}

.cart-btn--primary {
  border: none;
  background: linear-gradient(135deg, var(--cart-danger), var(--cart-danger-dark));
  color: #fff;
  box-shadow: 0 10px 22px rgba(220, 38, 38, 0.22);
}

.cart-btn--primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 14px 28px rgba(220, 38, 38, 0.28);
}

/* TRANSITIONS */
.cart-overlay-enter-active,
.cart-overlay-leave-active {
  transition: opacity 0.25s ease;
}

.cart-overlay-enter-from,
.cart-overlay-leave-to {
  opacity: 0;
}

.cart-panel-enter-active,
.cart-panel-leave-active {
  transition: transform 0.28s ease, opacity 0.28s ease;
}

.cart-panel-enter-from,
.cart-panel-leave-to {
  transform: translateX(100%);
  opacity: 0.98;
}

/* RESPONSIVE */
@media (max-width: 640px) {
  .cart-drawer {
    width: 100%;
  }

  .cart-header {
    padding: 18px 16px 16px;
  }

  .cart-header__title {
    font-size: 22px;
  }

  .cart-body {
    padding: 10px 16px 120px;
  }

  .cart-item {
    grid-template-columns: 80px 1fr;
    gap: 12px;
    padding: 14px 0;
  }

  .cart-item__image-wrap {
    width: 80px;
    height: 80px;
    border-radius: 14px;
  }

  .cart-item__bottom {
    flex-direction: column;
    align-items: flex-start;
  }

  .cart-item__actions {
    width: 100%;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .cart-item__remove {
    display: none;
  }

  .cart-item__remove--mobile {
    display: inline-block;
  }

  .cart-footer {
    padding: 16px;
  }

  .cart-footer__actions {
    grid-template-columns: 1fr;
  }

  .cart-btn {
    width: 100%;
  }
}
</style>