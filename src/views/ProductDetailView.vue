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
      <div class="product-detail__state-icon">⏳</div>
      <p>Cargando producto...</p>
    </div>

    <div v-else-if="error" class="product-detail__state product-detail__state--error">
      <div class="product-detail__state-icon">⚠️</div>
      <p>{{ error }}</p>
    </div>

    <div v-else-if="!product" class="product-detail__state">
      <div class="product-detail__state-icon">📦</div>
      <p>No se encontró el producto.</p>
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
          <span v-if="product.in_stock" class="product-detail__meta--success">Disponible</span>
          <span v-else class="product-detail__meta--danger">Agotado</span>
        </div>

        <h1 class="product-detail__title">
          {{ product.name }}
        </h1>

        <p class="product-detail__code">
          Código del producto:
          <strong>{{ product.code }}</strong>
        </p>

        <div class="product-detail__price-stock">
          <div class="product-detail__price">
            <ProductPrice
              :price="product.price"
              :sale-price="product.sale_price"
            />
          </div>

          <div class="product-detail__stock">
            <ProductStockBadge
              :in-stock="product.in_stock"
              :available-stock="product.available_stock"
            />
          </div>
        </div>

        <div class="product-detail__summary" v-if="product.short_description">
          <p>{{ product.short_description }}</p>
        </div>

        <div v-if="product.in_stock" class="product-detail__purchase-box">
          <div class="product-detail__quantity">
            <div class="product-detail__quantity-head">
              <p class="product-detail__quantity-label">Cantidad</p>
              <p class="product-detail__quantity-help">
                Máximo disponible: {{ product.available_stock }}
              </p>
            </div>

            <div class="product-detail__quantity-control">
              <button
                type="button"
                class="product-detail__qty-btn"
                @click="decreaseQuantity"
                :disabled="quantity <= 1"
              >
                −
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
          </div>

          <div v-if="cartItem" class="product-detail__in-cart">
            Ya tienes <strong>{{ cartItem.quantity }}</strong> unidad(es) en tu carrito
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

            <router-link to="/checkout" class="product-detail__secondary-btn">
              Ir al checkout
            </router-link>
          </div>

          <div class="product-detail__trust">
            <div class="product-detail__trust-item">
              <strong>Compra segura</strong>
              <span>Tu pedido se registra rápidamente.</span>
            </div>
            <div class="product-detail__trust-item">
              <strong>Atención personalizada</strong>
              <span>Te ayudamos a validar la pieza correcta.</span>
            </div>
          </div>
        </div>

        <div v-else class="product-detail__out-of-stock">
          <strong>Producto no disponible</strong>
          <p>Este producto no tiene stock por el momento.</p>
        </div>

        <div class="product-detail__specs">
          <div class="product-detail__specs-header">
            <h2>Especificaciones</h2>
          </div>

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
      <h2>Descripción del producto</h2>
      <p>{{ product.description }}</p>
    </div>
  </section>
</template>

<style scoped>
.product-detail {
  max-width: 1280px;
  margin: 0 auto;
  padding: 36px 20px 64px;
  background: #f8fafc;
}

.product-detail__topbar {
  margin-bottom: 20px;
}

.product-detail__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  color: #111827;
  font-weight: 700;
  transition: color 0.2s ease;
}

.product-detail__back:hover {
  color: #dc2626;
}

.product-detail__layout {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(360px, 0.9fr);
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
  border-radius: 24px;
  padding: 28px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
}

.product-detail__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
}

.product-detail__meta span {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 6px 12px;
  border-radius: 999px;
  background: #f3f4f6;
  color: #374151;
  font-size: 13px;
  font-weight: 700;
}

.product-detail__meta--success {
  background: #ecfdf5 !important;
  color: #15803d !important;
}

.product-detail__meta--danger {
  background: #fef2f2 !important;
  color: #b91c1c !important;
}

.product-detail__title {
  margin: 0 0 12px;
  font-size: 34px;
  line-height: 1.15;
  color: #111827;
}

.product-detail__code {
  margin: 0 0 20px;
  color: #4b5563;
  font-size: 15px;
}

.product-detail__price-stock {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 18px;
}

.product-detail__stock,
.product-detail__price {
  margin: 0;
}

.product-detail__summary {
  margin-bottom: 24px;
  color: #374151;
  line-height: 1.7;
  font-size: 15px;
}

.product-detail__purchase-box {
  margin-bottom: 24px;
  padding: 20px;
  border: 1px solid #eef2f7;
  border-radius: 20px;
  background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
}

.product-detail__quantity {
  margin-bottom: 18px;
}

.product-detail__quantity-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  margin-bottom: 10px;
}

.product-detail__quantity-label {
  margin: 0;
  font-size: 14px;
  font-weight: 800;
  color: #111827;
}

.product-detail__quantity-help {
  margin: 0;
  font-size: 13px;
  color: #6b7280;
}

.product-detail__quantity-control {
  display: inline-flex;
  align-items: center;
  border: 1px solid #d1d5db;
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
}

.product-detail__qty-btn {
  width: 48px;
  height: 48px;
  border: none;
  background: #f9fafb;
  font-size: 22px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.product-detail__qty-btn:hover:not(:disabled) {
  background: #f3f4f6;
}

.product-detail__qty-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.product-detail__qty-input {
  width: 80px;
  height: 48px;
  border: none;
  text-align: center;
  font-size: 16px;
  font-weight: 800;
  outline: none;
  background: #fff;
}

.product-detail__in-cart {
  margin-bottom: 16px;
  padding: 12px 14px;
  border-radius: 14px;
  background: #f0fdf4;
  color: #15803d;
  font-weight: 700;
  border: 1px solid #bbf7d0;
}

.product-detail__actions {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  margin-bottom: 18px;
}

.product-detail__button,
.product-detail__secondary-btn {
  width: 100%;
  min-height: 52px;
  border-radius: 16px;
  font-size: 16px;
  font-weight: 800;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, opacity 0.2s ease, box-shadow 0.2s ease;
}

.product-detail__button {
  border: none;
  background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
  color: #fff;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(220, 38, 38, 0.22);
}

.product-detail__button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 14px 28px rgba(220, 38, 38, 0.28);
}

.product-detail__button:disabled {
  background: #d1d5db;
  color: #6b7280;
  box-shadow: none;
  cursor: not-allowed;
}

.product-detail__secondary-btn {
  border: 1px solid #e5e7eb;
  background: #fff;
  color: #111827;
}

.product-detail__secondary-btn:hover {
  transform: translateY(-1px);
  border-color: #d1d5db;
}

.product-detail__trust {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.product-detail__trust-item {
  padding: 14px;
  border-radius: 16px;
  background: #f8fafc;
}

.product-detail__trust-item strong {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  color: #111827;
}

.product-detail__trust-item span {
  font-size: 13px;
  color: #6b7280;
  line-height: 1.5;
}

.product-detail__out-of-stock {
  margin-bottom: 24px;
  padding: 16px;
  border-radius: 16px;
  background: #fef2f2;
  border: 1px solid #fecaca;
}

.product-detail__out-of-stock strong {
  display: block;
  margin-bottom: 6px;
  color: #b91c1c;
}

.product-detail__out-of-stock p {
  margin: 0;
  color: #7f1d1d;
  line-height: 1.5;
}

.product-detail__specs {
  border-top: 1px solid #e5e7eb;
  padding-top: 20px;
}

.product-detail__specs-header {
  margin-bottom: 8px;
}

.product-detail__specs-header h2 {
  margin: 0 0 6px;
  font-size: 20px;
  color: #111827;
}

.product-detail__spec-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
}

.product-detail__spec-row span {
  color: #6b7280;
}

.product-detail__spec-row strong {
  color: #111827;
  text-align: right;
}

.product-detail__description {
  margin-top: 32px;
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  background: #fff;
  padding: 28px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.product-detail__description h2 {
  margin: 0 0 14px;
  font-size: 24px;
  color: #111827;
}

.product-detail__description p {
  margin: 0;
  line-height: 1.85;
  color: #374151;
}

.product-detail__state {
  border: 1px dashed #d1d5db;
  border-radius: 22px;
  padding: 48px 20px;
  text-align: center;
  background: #fff;
  color: #374151;
}

.product-detail__state-icon {
  font-size: 34px;
  margin-bottom: 10px;
}

.product-detail__state p {
  margin: 0;
  font-weight: 600;
}

.product-detail__state--error {
  color: #b91c1c;
  border-color: #fecaca;
  background: #fff7f7;
}

@media (max-width: 992px) {
  .product-detail {
    padding: 28px 16px 56px;
  }

  .product-detail__layout {
    grid-template-columns: 1fr;
  }

  .product-detail__title {
    font-size: 28px;
  }

  .product-detail__trust {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .product-detail__info,
  .product-detail__description {
    padding: 20px;
    border-radius: 20px;
  }

  .product-detail__title {
    font-size: 24px;
  }

  .product-detail__quantity-head,
  .product-detail__price-stock,
  .product-detail__spec-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .product-detail__spec-row strong {
    text-align: left;
  }

  .product-detail__quantity-control {
    width: 100%;
    justify-content: space-between;
  }

  .product-detail__qty-input {
    flex: 1;
    width: auto;
  }
}
</style>