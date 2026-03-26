<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, watch, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '../stores/productStore'
import { useCartStore } from '../stores/cartStore'
import { useToastStore } from '../stores/toastStore'
import { useUiStore } from '../stores/uiStore'
import ProductGallery from '../components/products/ProductGallery.vue'
import ProductPrice from '../components/products/ProductPrice.vue'
import ProductStockBadge from '../components/products/ProductStockBadge.vue'

const route = useRoute()
const productStore = useProductStore()
const cartStore = useCartStore()
const toastStore = useToastStore()
const uiStore = useUiStore()

const product = computed(() => productStore.currentProduct)
const loading = computed(() => productStore.currentProductLoading)
const error = computed(() => productStore.currentProductError)

const quantity = ref(1)

const cartItem = computed(() => {
  if (!product.value) return null
  return cartStore.getItemById(product.value.id)
})

async function loadProduct() {
  const slug = String(route.params.slug || '')
  if (!slug) return
  await productStore.fetchProductBySlug(slug)
}

function decreaseQuantity() {
  if (quantity.value > 1) {
    quantity.value -= 1
  }
}

function increaseQuantity() {
  if (!product.value) return

  const maxStock = product.value.available_stock || 0

  if (quantity.value < maxStock) {
    quantity.value += 1
  }
}

function normalizeQuantity() {
  if (!product.value) {
    quantity.value = 1
    return
  }

  const maxStock = Math.max(1, product.value.available_stock || 1)

  if (!Number.isFinite(quantity.value)) {
    quantity.value = 1
    return
  }

  if (quantity.value < 1) {
    quantity.value = 1
  }

  if (quantity.value > maxStock) {
    quantity.value = maxStock
  }
}

function handleAddToCart() {
  if (!product.value) return

  const result = cartStore.addProduct(product.value, quantity.value)

  toastStore.show(
    result.message,
    result.ok ? 'success' : 'error'
  )

  if (result.ok) {
    uiStore.openCartDrawer()
  }
}

watch(
  () => route.params.slug,
  async () => {
    await loadProduct()
  },
)

watch(
  () => product.value?.id,
  () => {
    quantity.value = 1
  },
)

onMounted(async () => {
  await loadProduct()
})

onBeforeUnmount(() => {
  productStore.clearCurrentProduct()
})
</script>

<template>
  <section class="product-detail">
    <div class="product-detail__topbar">
      <router-link to="/catalogo" class="product-detail__back">
        ← Volver al catálogo
      </router-link>
    </div>

    <div v-if="loading" class="product-detail__state">
      Cargando producto...
    </div>

    <div v-else-if="error" class="product-detail__state product-detail__state--error">
      {{ error }}
    </div>

    <div v-else-if="!product" class="product-detail__state">
      No se encontró el producto.
    </div>

    <div v-else class="product-detail__layout">
      <div class="product-detail__gallery">
        <ProductGallery
          :image="product.main_image"
          :alt="product.name"
        />
      </div>

      <div class="product-detail__info">
        <div class="product-detail__meta">
          <span v-if="product.brand">{{ product.brand.name }}</span>
          <span v-if="product.category">{{ product.category.name }}</span>
        </div>

        <h1 class="product-detail__title">
          {{ product.name }}
        </h1>

        <p class="product-detail__code">
          Código: <strong>{{ product.code }}</strong>
        </p>

        <div class="product-detail__stock">
          <ProductStockBadge
            :in-stock="product.in_stock"
            :available-stock="product.available_stock"
          />
        </div>

        <div class="product-detail__price">
          <ProductPrice
            :price="product.price"
            :sale-price="product.sale_price"
          />
        </div>

        <div class="product-detail__summary">
          <p v-if="product.short_description">
            {{ product.short_description }}
          </p>
        </div>

        <div v-if="product.in_stock" class="product-detail__quantity">
          <p class="product-detail__quantity-label">Cantidad</p>

          <div class="product-detail__quantity-control">
            <button
              type="button"
              class="product-detail__qty-btn"
              @click="decreaseQuantity"
              :disabled="quantity <= 1"
            >
              -
            </button>

            <input
              v-model.number="quantity"
              type="number"
              min="1"
              :max="product.available_stock"
              class="product-detail__qty-input"
              @change="normalizeQuantity"
            />

            <button
              type="button"
              class="product-detail__qty-btn"
              @click="increaseQuantity"
              :disabled="quantity >= product.available_stock"
            >
              +
            </button>
          </div>

          <p class="product-detail__quantity-help">
            Máximo disponible: {{ product.available_stock }}
          </p>
        </div>

        <div v-if="cartItem" class="product-detail__in-cart">
          <p>
            Ya tienes <strong>{{ cartItem.quantity }}</strong> unidad(es) en tu carrito
          </p>
        </div>

        <div class="product-detail__actions">
          <button
            class="product-detail__button"
            :disabled="!product.in_stock || product.available_stock <= 0"
            type="button"
            @click="handleAddToCart"
          >
            {{
              !product.in_stock
                ? 'No disponible'
                : cartItem
                ? 'Agregar más al carrito'
                : 'Agregar al carrito'
            }}
          </button>
        </div>

        <div class="product-detail__specs">
          <div class="product-detail__spec-row">
            <span>Stock total</span>
            <strong>{{ product.stock_total }}</strong>
          </div>

          <div class="product-detail__spec-row">
            <span>Stock reservado</span>
            <strong>{{ product.reserved_stock_total }}</strong>
          </div>

          <div class="product-detail__spec-row">
            <span>Disponible</span>
            <strong>{{ product.available_stock }}</strong>
          </div>

          <div class="product-detail__spec-row" v-if="product.brand">
            <span>Marca</span>
            <strong>{{ product.brand.name }}</strong>
          </div>

          <div class="product-detail__spec-row" v-if="product.category">
            <span>Categoría</span>
            <strong>{{ product.category.name }}</strong>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="product && product.description"
      class="product-detail__description"
    >
      <h2>Descripción</h2>
      <p>{{ product.description }}</p>
    </div>
  </section>
</template>

<style scoped>
.product-detail {
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 20px 48px;
}

.product-detail__topbar {
  margin-bottom: 20px;
}

.product-detail__back {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  color: #111827;
  font-weight: 600;
}

.product-detail__layout {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(340px, 0.9fr);
  gap: 32px;
  align-items: start;
}

.product-detail__gallery,
.product-detail__info,
.product-detail__description {
  min-width: 0;
}

.product-detail__info {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 24px;
}

.product-detail__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}

.product-detail__meta span {
  display: inline-flex;
  padding: 6px 10px;
  border-radius: 999px;
  background: #f3f4f6;
  color: #374151;
  font-size: 13px;
  font-weight: 600;
}

.product-detail__title {
  margin: 0 0 12px;
  font-size: 30px;
  line-height: 1.15;
  color: #111827;
}

.product-detail__code {
  margin: 0 0 18px;
  color: #4b5563;
}

.product-detail__stock {
  margin-bottom: 18px;
}

.product-detail__price {
  margin-bottom: 18px;
}

.product-detail__summary {
  margin-bottom: 24px;
  color: #374151;
  line-height: 1.6;
}

.product-detail__actions {
  margin-bottom: 24px;
}

.product-detail__button {
  width: 100%;
  min-height: 50px;
  border: none;
  border-radius: 14px;
  background: #dc2626;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}

.product-detail__button:disabled {
  background: #d1d5db;
  color: #6b7280;
  cursor: not-allowed;
}

.product-detail__specs {
  border-top: 1px solid #e5e7eb;
  padding-top: 18px;
}

.product-detail__spec-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid #f3f4f6;
}

.product-detail__spec-row span {
  color: #6b7280;
}

.product-detail__description {
  margin-top: 32px;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  background: #fff;
  padding: 24px;
}

.product-detail__description h2 {
  margin: 0 0 14px;
  font-size: 22px;
}

.product-detail__description p {
  margin: 0;
  line-height: 1.8;
  color: #374151;
}

.product-detail__state {
  border: 1px dashed #d1d5db;
  border-radius: 18px;
  padding: 40px 20px;
  text-align: center;
  background: #fff;
}

.product-detail__quantity {
  margin-bottom: 24px;
}

.product-detail__quantity-label {
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 700;
  color: #111827;
}

.product-detail__quantity-control {
  display: inline-flex;
  align-items: center;
  border: 1px solid #d1d5db;
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
}

.product-detail__qty-btn {
  width: 44px;
  height: 44px;
  border: none;
  background: #f9fafb;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
}

.product-detail__qty-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.product-detail__qty-input {
  width: 72px;
  height: 44px;
  border: none;
  text-align: center;
  font-size: 16px;
  font-weight: 700;
  outline: none;
}

.product-detail__quantity-help {
  margin: 8px 0 0;
  font-size: 13px;
  color: #6b7280;
}

.product-detail__state--error {
  color: #b91c1c;
}

.product-detail__in-cart {
  margin-bottom: 16px;
  padding: 10px 14px;
  border-radius: 12px;
  background: #f0fdf4;
  color: #15803d;
  font-weight: 600;
}

@media (max-width: 992px) {
  .product-detail__layout {
    grid-template-columns: 1fr;
  }

  .product-detail__title {
    font-size: 24px;
  }
}
</style>