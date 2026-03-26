<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '../../stores/cartStore'
import { useUiStore } from '../../stores/uiStore'

const cartStore = useCartStore()
const uiStore = useUiStore()

const itemCount = computed(() => cartStore.itemCount)

function openCart() {
  uiStore.openCartDrawer()
}
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <router-link to="/" class="app-header__logo">
        IRSAD
      </router-link>

      <nav class="app-header__nav">
        <router-link to="/catalogo">Catálogo</router-link>

        <button
          type="button"
          class="app-header__cart"
          @click="openCart"
        >
          Carrito
          <span v-if="itemCount > 0" class="app-header__cart-badge">
            {{ itemCount }}
          </span>
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #e5e7eb;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
}

.app-header__inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.app-header__logo {
  text-decoration: none;
  font-weight: 900;
  font-size: 22px;
  color: #111827;
  letter-spacing: 0.5px;
}

.app-header__nav {
  display: flex;
  align-items: center;
  gap: 14px;
}

.app-header__nav a {
  text-decoration: none;
  color: #111827;
  font-weight: 700;
}

.app-header__cart {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  border-radius: 12px;
  padding: 10px 16px;
  background: #111827;
  color: white;
  font-weight: 800;
  cursor: pointer;
}

.app-header__cart-badge {
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: #dc2626;
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
}
</style>