<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore'
import { useToastStore } from '../stores/toastStore'
import { formatPrice } from '../utils/formatPrice'
import { orderService } from '../services/orderService'
import type { CheckoutFormData, CreateOrderPayload } from '../types/checkout'

const router = useRouter()
const cartStore = useCartStore()
const toastStore = useToastStore()

const items = computed(() => cartStore.items)
const subtotal = computed(() => cartStore.subtotal)
const hasItems = computed(() => cartStore.hasItems)

const isSubmitting = ref(false)

const form = reactive<CheckoutFormData>({
  first_name: '',
  last_name: '',
  email: '',
  phone: '',

  department: '',
  province: '',
  district: '',
  address_line1: '',
  address_line2: '',
  reference_text: '',

  payment_method: 'cash_on_delivery',
  notes: '',
})

const errors = reactive<Record<string, string>>({
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  department: '',
  province: '',
  district: '',
  address_line1: '',
})

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function clearErrors() {
  Object.keys(errors).forEach((key) => {
    errors[key] = ''
  })
}

function validateForm() {
  clearErrors()
  let isValid = true

  if (!form.first_name.trim()) {
    errors.first_name = 'Ingresa tus nombres.'
    isValid = false
  }

  if (!form.last_name.trim()) {
    errors.last_name = 'Ingresa tus apellidos.'
    isValid = false
  }

  if (!form.email.trim()) {
    errors.email = 'Ingresa tu email.'
    isValid = false
  } else if (!validateEmail(form.email)) {
    errors.email = 'Ingresa un email válido.'
    isValid = false
  }

  if (!form.phone.trim()) {
    errors.phone = 'Ingresa tu teléfono.'
    isValid = false
  }

  if (!form.department.trim()) {
    errors.department = 'Ingresa el departamento.'
    isValid = false
  }

  if (!form.province.trim()) {
    errors.province = 'Ingresa la provincia.'
    isValid = false
  }

  if (!form.district.trim()) {
    errors.district = 'Ingresa el distrito.'
    isValid = false
  }

  if (!form.address_line1.trim()) {
    errors.address_line1 = 'Ingresa la dirección.'
    isValid = false
  }

  return isValid
}

function buildOrderPayload(): CreateOrderPayload {
  return {
    customer: {
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    },
    shipping: {
      department: form.department.trim(),
      province: form.province.trim(),
      district: form.district.trim(),
      address_line1: form.address_line1.trim(),
      address_line2: form.address_line2.trim(),
      reference_text: form.reference_text.trim(),
    },
    items: cartStore.items.map((item) => ({
      product_id: item.id,
      quantity: item.quantity,
    })),
    payment_method: form.payment_method,
    notes: form.notes.trim(),
  }
}

async function submitOrder() {
  if (!hasItems.value) {
    toastStore.show('Tu carrito está vacío.', 'error')
    return
  }

  const isValid = validateForm()

  if (!isValid) {
    toastStore.show('Revisa los campos obligatorios.', 'error')
    return
  }

  isSubmitting.value = true

  try {
    const payload = buildOrderPayload()
    const response = await orderService.createOrder(payload)

    console.log('ORDER CREATED:', response)

    cartStore.clearCart()
    toastStore.show('Pedido registrado correctamente.', 'success')

    router.push('/catalogo')
  } catch (error: any) {
    console.error('Error creando pedido:', error)

    const message =
      error?.response?.data?.message ||
      'No se pudo registrar el pedido. Inténtalo nuevamente.'

    toastStore.show(message, 'error')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="checkout-page">
    <div class="checkout-page__header">
      <h1>Checkout</h1>
      <p>Completa tus datos para registrar el pedido.</p>
    </div>

    <div v-if="!hasItems" class="checkout-page__empty">
      <p>Tu carrito está vacío.</p>
      <router-link to="/catalogo" class="checkout-page__empty-link">
        Ir al catálogo
      </router-link>
    </div>

    <div v-else class="checkout-page__layout">
      <form class="checkout-form" @submit.prevent="submitOrder">
        <div class="checkout-card">
          <h2>Datos del cliente</h2>

          <div class="checkout-grid checkout-grid--2">
            <div class="checkout-field">
              <label for="first_name">Nombres *</label>
              <input id="first_name" v-model="form.first_name" type="text" />
              <small v-if="errors.first_name" class="checkout-error">{{ errors.first_name }}</small>
            </div>

            <div class="checkout-field">
              <label for="last_name">Apellidos *</label>
              <input id="last_name" v-model="form.last_name" type="text" />
              <small v-if="errors.last_name" class="checkout-error">{{ errors.last_name }}</small>
            </div>
          </div>

          <div class="checkout-grid checkout-grid--2">
            <div class="checkout-field">
              <label for="email">Email *</label>
              <input id="email" v-model="form.email" type="email" />
              <small v-if="errors.email" class="checkout-error">{{ errors.email }}</small>
            </div>

            <div class="checkout-field">
              <label for="phone">Teléfono *</label>
              <input id="phone" v-model="form.phone" type="text" />
              <small v-if="errors.phone" class="checkout-error">{{ errors.phone }}</small>
            </div>
          </div>
        </div>

        <div class="checkout-card">
          <h2>Dirección de envío</h2>

          <div class="checkout-grid checkout-grid--3">
            <div class="checkout-field">
              <label for="department">Departamento *</label>
              <input id="department" v-model="form.department" type="text" />
              <small v-if="errors.department" class="checkout-error">{{ errors.department }}</small>
            </div>

            <div class="checkout-field">
              <label for="province">Provincia *</label>
              <input id="province" v-model="form.province" type="text" />
              <small v-if="errors.province" class="checkout-error">{{ errors.province }}</small>
            </div>

            <div class="checkout-field">
              <label for="district">Distrito *</label>
              <input id="district" v-model="form.district" type="text" />
              <small v-if="errors.district" class="checkout-error">{{ errors.district }}</small>
            </div>
          </div>

          <div class="checkout-field">
            <label for="address_line1">Dirección *</label>
            <input id="address_line1" v-model="form.address_line1" type="text" />
            <small v-if="errors.address_line1" class="checkout-error">{{ errors.address_line1 }}</small>
          </div>

          <div class="checkout-field">
            <label for="address_line2">Dirección adicional</label>
            <input id="address_line2" v-model="form.address_line2" type="text" />
          </div>

          <div class="checkout-field">
            <label for="reference_text">Referencia</label>
            <input id="reference_text" v-model="form.reference_text" type="text" />
          </div>

          <div class="checkout-field">
            <label for="notes">Notas del pedido</label>
            <textarea id="notes" v-model="form.notes" rows="4" />
          </div>
        </div>

        <div class="checkout-card">
          <h2>Método de pago</h2>

          <div class="checkout-payment">
            <label class="checkout-radio">
              <input
                v-model="form.payment_method"
                type="radio"
                value="cash_on_delivery"
              />
              <span>Pago contra entrega</span>
            </label>
          </div>
        </div>

        <div class="checkout-card checkout-card--mobile">
          <button class="checkout-submit" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Procesando...' : 'Confirmar pedido' }}
          </button>
        </div>
      </form>

      <aside class="checkout-summary">
        <div class="checkout-card">
          <h2>Resumen del pedido</h2>

          <div class="checkout-summary__items">
            <article
              v-for="item in items"
              :key="item.id"
              class="checkout-summary__item"
            >
              <img
                :src="item.main_image || 'https://via.placeholder.com/100x80?text=Sin+imagen'"
                :alt="item.name"
                class="checkout-summary__image"
              />

              <div class="checkout-summary__info">
                <router-link :to="`/producto/${item.slug}`" class="checkout-summary__name">
                  {{ item.name }}
                </router-link>

                <p class="checkout-summary__meta">
                  {{ item.brand_name || 'Sin marca' }}
                </p>

                <p class="checkout-summary__qty">
                  Cantidad: {{ item.quantity }}
                </p>
              </div>

              <div class="checkout-summary__side">
                <strong>{{ formatPrice(item.price * item.quantity) }}</strong>
              </div>
            </article>
          </div>

          <div class="checkout-summary__totals">
            <div class="checkout-summary__row">
              <span>Subtotal</span>
              <strong>{{ formatPrice(subtotal) }}</strong>
            </div>

            <div class="checkout-summary__row">
              <span>Envío</span>
              <strong>Por coordinar</strong>
            </div>

            <div class="checkout-summary__row checkout-summary__row--total">
              <span>Total</span>
              <strong>{{ formatPrice(subtotal) }}</strong>
            </div>
          </div>

          <button
            class="checkout-submit checkout-submit--desktop"
            type="button"
            @click="submitOrder"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? 'Procesando...' : 'Confirmar pedido' }}
          </button>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.checkout-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 20px 48px;
}

.checkout-page__header {
  margin-bottom: 24px;
}

.checkout-page__header h1 {
  margin: 0 0 8px;
  font-size: 32px;
}

.checkout-page__header p {
  margin: 0;
  color: #6b7280;
}

.checkout-page__empty {
  border: 1px dashed #d1d5db;
  border-radius: 16px;
  padding: 40px 20px;
  background: #fff;
  text-align: center;
}

.checkout-page__empty-link {
  display: inline-flex;
  margin-top: 16px;
  text-decoration: none;
  font-weight: 700;
  color: #dc2626;
}

.checkout-page__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  gap: 24px;
  align-items: start;
}

.checkout-form,
.checkout-summary {
  min-width: 0;
}

.checkout-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 24px;
  margin-bottom: 20px;
}

.checkout-card h2 {
  margin: 0 0 18px;
  font-size: 22px;
}

.checkout-grid {
  display: grid;
  gap: 16px;
}

.checkout-grid--2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.checkout-grid--3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.checkout-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.checkout-field label {
  font-size: 14px;
  font-weight: 700;
  color: #111827;
}

.checkout-field input,
.checkout-field textarea {
  width: 100%;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  padding: 12px 14px;
  font: inherit;
  outline: none;
  background: #fff;
}

.checkout-field input:focus,
.checkout-field textarea:focus {
  border-color: #dc2626;
}

.checkout-error {
  color: #b91c1c;
  font-size: 13px;
}

.checkout-payment {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.checkout-radio {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
}

.checkout-summary__items {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 20px;
}

.checkout-summary__item {
  display: grid;
  grid-template-columns: 72px 1fr auto;
  gap: 12px;
  align-items: start;
}

.checkout-summary__image {
  width: 72px;
  height: 72px;
  object-fit: contain;
  border-radius: 12px;
  background: #f8fafc;
}

.checkout-summary__info {
  min-width: 0;
}

.checkout-summary__name {
  display: inline-block;
  text-decoration: none;
  font-weight: 700;
  color: #111827;
  line-height: 1.3;
  margin-bottom: 6px;
}

.checkout-summary__meta,
.checkout-summary__qty {
  margin: 0 0 4px;
  font-size: 13px;
  color: #6b7280;
}

.checkout-summary__side {
  white-space: nowrap;
}

.checkout-summary__totals {
  border-top: 1px solid #e5e7eb;
  padding-top: 16px;
  margin-bottom: 20px;
}

.checkout-summary__row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}

.checkout-summary__row--total {
  font-size: 18px;
  margin-top: 8px;
  padding-top: 12px;
  border-top: 1px solid #f3f4f6;
}

.checkout-submit {
  width: 100%;
  min-height: 52px;
  border: none;
  border-radius: 14px;
  background: #dc2626;
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
}

.checkout-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.checkout-card--mobile {
  display: none;
}

@media (max-width: 992px) {
  .checkout-page__layout {
    grid-template-columns: 1fr;
  }

  .checkout-grid--2,
  .checkout-grid--3 {
    grid-template-columns: 1fr;
  }

  .checkout-submit--desktop {
    display: none;
  }

  .checkout-card--mobile {
    display: block;
  }
}
</style>