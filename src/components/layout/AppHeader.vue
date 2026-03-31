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
      <router-link to="/" class="app-header__logo" aria-label="Ir al inicio">
        <span class="app-header__logo-mark">I</span>
        <span class="app-header__logo-text">IRSAD</span>
      </router-link>

      <nav class="app-header__nav" aria-label="Navegación principal">
        <router-link to="/" class="app-header__link">
          Inicio
        </router-link>

        <router-link to="/catalogo" class="app-header__link">
          Catálogo
        </router-link>

        <button
          type="button"
          class="app-header__cart"
          @click="openCart"
          aria-label="Abrir carrito"
        >
          <span class="app-header__cart-icon">🛒</span>
          <span class="app-header__cart-text">Carrito</span>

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
  border-bottom: 1px solid rgba(229, 231, 235, 0.9);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(14px);
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
}

.app-header__inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

/* LOGO */
.app-header__logo {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  flex-shrink: 0;
}

.app-header__logo-mark {
  width: 40px;
  height: 40px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #111827, #1f2937);
  color: #ffffff;
  font-size: 18px;
  font-weight: 900;
  box-shadow: 0 8px 20px rgba(17, 24, 39, 0.18);
}

.app-header__logo-text {
  font-size: 22px;
  font-weight: 900;
  letter-spacing: 0.6px;
  color: #111827;
}

/* NAV */
.app-header__nav {
  display: flex;
  align-items: center;
  gap: 10px;
}

.app-header__link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  padding: 0 14px;
  border-radius: 12px;
  text-decoration: none;
  color: #111827;
  font-weight: 700;
  transition: all 0.2s ease;
}

.app-header__link:hover {
  background: #f3f4f6;
  color: #dc2626;
}

.app-header__link.router-link-active {
  background: #fef2f2;
  color: #b91c1c;
}

/* CART */
.app-header__cart {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 46px;
  padding: 0 18px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #dc2626, #b91c1c);
  color: #ffffff;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(220, 38, 38, 0.22);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.app-header__cart:hover {
  transform: translateY(-1px);
  box-shadow: 0 14px 28px rgba(220, 38, 38, 0.28);
  filter: brightness(1.02);
}

.app-header__cart:active {
  transform: translateY(0);
}

.app-header__cart-icon {
  font-size: 16px;
  line-height: 1;
}

.app-header__cart-text {
  white-space: nowrap;
}

.app-header__cart-badge {
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: #ffffff;
  color: #b91c1c;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 900;
  line-height: 1;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .app-header__inner {
    padding: 12px 16px;
  }

  .app-header__logo-mark {
    width: 36px;
    height: 36px;
    border-radius: 12px;
    font-size: 16px;
  }

  .app-header__logo-text {
    font-size: 20px;
  }

  .app-header__nav {
    gap: 8px;
  }

  .app-header__link {
    min-height: 40px;
    padding: 0 10px;
    font-size: 14px;
  }

  .app-header__cart {
    min-height: 42px;
    padding: 0 14px;
    gap: 8px;
  }

  .app-header__cart-text {
    display: none;
  }
}

@media (max-width: 520px) {
  .app-header__inner {
    gap: 12px;
  }

  .app-header__logo {
    gap: 10px;
  }

  .app-header__logo-text {
    font-size: 18px;
  }

  .app-header__link {
    padding: 0 8px;
    font-size: 13px;
  }

  .app-header__cart {
    padding: 0 12px;
    border-radius: 12px;
  }
}
</style>