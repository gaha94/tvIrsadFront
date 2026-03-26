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
        class="cart-drawer-overlay"
        @click="closeDrawer"
      />
    </transition>

    <transition name="cart-panel">
      <aside v-if="isOpen" class="cart-drawer">
        <div class="cart-drawer__header">
          <div>
            <h2>Tu carrito</h2>
            <p>{{ itemCount }} producto(s)</p>
          </div>

          <button
            type="button"
            class="cart-drawer__close"
            @click="closeDrawer"
          >
            ✕
          </button>
        </div>

        <div v-if="items.length === 0" class="cart-drawer__empty">
          <p>Tu carrito está vacío.</p>
          <button
            type="button"
            class="cart-drawer__continue"
            @click="closeDrawer"
          >
            Seguir comprando
          </button>
        </div>

        <template v-else>
          <div class="cart-drawer__body">
            <article
              v-for="item in items"
              :key="item.id"
              class="cart-drawer__item"
            >
              <img
                :src="item.main_image || 'https://via.placeholder.com/120x100?text=Sin+imagen'"
                :alt="item.name"
                class="cart-drawer__item-image"
              />

              <div class="cart-drawer__item-info">
                <router-link
                  :to="`/producto/${item.slug}`"
                  class="cart-drawer__item-name"
                  @click="closeDrawer"
                >
                  {{ item.name }}
                </router-link>

                <p class="cart-drawer__item-brand">
                  {{ item.brand_name || 'Sin marca' }}
                </p>

                <p class="cart-drawer__item-price">
                  {{ formatPrice(item.price) }}
                </p>

                <div class="cart-drawer__qty">
                  <button
                    type="button"
                    @click="cartStore.decrementItem(item.id)"
                  >
                    -
                  </button>

                  <span>{{ item.quantity }}</span>

                  <button
                    type="button"
                    @click="cartStore.incrementItem(item.id)"
                    :disabled="item.quantity >= item.available_stock"
                  >
                    +
                  </button>
                </div>
              </div>

              <div class="cart-drawer__item-side">
                <p class="cart-drawer__item-total">
                  {{ formatPrice(item.price * item.quantity) }}
                </p>

                <button
                  type="button"
                  class="cart-drawer__remove"
                  @click="cartStore.removeItem(item.id)"
                >
                  Eliminar
                </button>
              </div>
            </article>
          </div>

          <div class="cart-drawer__footer">
            <div class="cart-drawer__summary">
              <span>Subtotal</span>
              <strong>{{ formatPrice(subtotal) }}</strong>
            </div>

            <div class="cart-drawer__actions">
              <button
                type="button"
                class="cart-drawer__secondary"
                @click="closeDrawer"
              >
                Seguir comprando
              </button>

              <button
                type="button"
                class="cart-drawer__primary"
                @click="goToCart"
              >
                Ver carrito
              </button>
            </div>
          </div>
        </template>
      </aside>
    </transition>
  </Teleport>
</template>

<style scoped>
.cart-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(17, 24, 39, 0.5);
  z-index: 9998;
  backdrop-filter: blur(2px);
}

.cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(440px, 100%);
  height: 100vh;
  background: #ffffff;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.12);
}

.cart-drawer__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 20px 16px;
  border-bottom: 1px solid #e5e7eb;
}

.cart-drawer__header h2 {
  margin: 0 0 4px;
  font-size: 22px;
  color: #111827;
}

.cart-drawer__header p {
  margin: 0;
  color: #6b7280;
  font-size: 14px;
}

.cart-drawer__close {
  width: 40px;
  height: 40px;
  border: none;
  background: #f3f4f6;
  border-radius: 12px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 700;
}

.cart-drawer__empty {
  padding: 32px 20px;
}

.cart-drawer__empty p {
  margin: 0 0 16px;
  color: #374151;
}

.cart-drawer__continue {
  width: 100%;
  min-height: 46px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  background: white;
  font-weight: 700;
  cursor: pointer;
}

.cart-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px;
}

.cart-drawer__item {
  display: grid;
  grid-template-columns: 88px 1fr auto;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid #f3f4f6;
}

.cart-drawer__item-image {
  width: 88px;
  height: 88px;
  object-fit: contain;
  border-radius: 12px;
  background: #f8fafc;
}

.cart-drawer__item-info {
  min-width: 0;
}

.cart-drawer__item-name {
  display: inline-block;
  text-decoration: none;
  font-weight: 700;
  color: #111827;
  line-height: 1.3;
  margin-bottom: 6px;
}

.cart-drawer__item-brand {
  margin: 0 0 8px;
  font-size: 13px;
  color: #6b7280;
}

.cart-drawer__item-price {
  margin: 0 0 10px;
  color: #dc2626;
  font-weight: 800;
}

.cart-drawer__qty {
  display: inline-flex;
  align-items: center;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  overflow: hidden;
}

.cart-drawer__qty button {
  width: 34px;
  height: 34px;
  border: none;
  background: #f9fafb;
  cursor: pointer;
  font-size: 18px;
  font-weight: 700;
}

.cart-drawer__qty button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.cart-drawer__qty span {
  width: 40px;
  text-align: center;
  font-weight: 700;
}

.cart-drawer__item-side {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  gap: 10px;
}

.cart-drawer__item-total {
  margin: 0;
  font-weight: 800;
  color: #111827;
}

.cart-drawer__remove {
  border: none;
  background: transparent;
  color: #b91c1c;
  font-weight: 700;
  cursor: pointer;
}

.cart-drawer__footer {
  border-top: 1px solid #e5e7eb;
  padding: 18px 20px 20px;
  background: #ffffff;
}

.cart-drawer__summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  font-size: 16px;
}

.cart-drawer__summary strong {
  font-size: 20px;
  color: #111827;
}

.cart-drawer__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.cart-drawer__secondary,
.cart-drawer__primary {
  min-height: 48px;
  border-radius: 12px;
  font-weight: 800;
  cursor: pointer;
}

.cart-drawer__secondary {
  border: 1px solid #d1d5db;
  background: white;
  color: #111827;
}

.cart-drawer__primary {
  border: none;
  background: #dc2626;
  color: white;
}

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

@media (max-width: 520px) {
  .cart-drawer {
    width: 100%;
  }

  .cart-drawer__item {
    grid-template-columns: 76px 1fr;
  }

  .cart-drawer__item-side {
    grid-column: 2;
    align-items: flex-start;
  }

  .cart-drawer__actions {
    grid-template-columns: 1fr;
  }
}
</style>