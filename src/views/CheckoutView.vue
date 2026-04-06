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
    <div class="checkout-page__hero">
      <div>
        <p class="checkout-page__eyebrow">Finalizar compra</p>
        <h1>Completa tu pedido</h1>
        <p class="checkout-page__subtitle">
          Ingresa tus datos de contacto y dirección para registrar correctamente tu compra.
        </p>
      </div>

      <div v-if="hasItems" class="checkout-page__badge">
        <span>{{ items.length }} {{ items.length === 1 ? 'producto' : 'productos' }}</span>
      </div>
    </div>

    <div v-if="!hasItems" class="checkout-page__empty">
      <div class="checkout-page__empty-icon">🛒</div>
      <h2>Tu carrito está vacío</h2>
      <p>Agrega productos al carrito antes de continuar con el checkout.</p>
      <router-link to="/catalogo" class="checkout-page__empty-link">
        Ir al catálogo
      </router-link>
    </div>

    <div v-else class="checkout-page__layout">
      <form class="checkout-form" @submit.prevent="submitOrder">
        <div class="checkout-card">
          <div class="checkout-section__header">
            <div>
              <p class="checkout-section__step">Paso 1</p>
              <h2>Datos del cliente</h2>
            </div>
            <span class="checkout-section__hint">Información de contacto</span>
          </div>

          <div class="checkout-grid checkout-grid--2">
            <div class="checkout-field">
              <label for="first_name">Nombres <span>*</span></label>
              <input
                id="first_name"
                v-model="form.first_name"
                type="text"
                placeholder="Ej. Juan Carlos"
              />
              <small v-if="errors.first_name" class="checkout-error">{{ errors.first_name }}</small>
            </div>

            <div class="checkout-field">
              <label for="last_name">Apellidos <span>*</span></label>
              <input
                id="last_name"
                v-model="form.last_name"
                type="text"
                placeholder="Ej. Pérez Gómez"
              />
              <small v-if="errors.last_name" class="checkout-error">{{ errors.last_name }}</small>
            </div>
          </div>

          <div class="checkout-grid checkout-grid--2">
            <div class="checkout-field">
              <label for="email">Correo electrónico <span>*</span></label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                placeholder="Ej. correo@ejemplo.com"
              />
              <small v-if="errors.email" class="checkout-error">{{ errors.email }}</small>
            </div>

            <div class="checkout-field">
              <label for="phone">Teléfono <span>*</span></label>
              <input
                id="phone"
                v-model="form.phone"
                type="text"
                placeholder="Ej. 987654321"
              />
              <small v-if="errors.phone" class="checkout-error">{{ errors.phone }}</small>
            </div>
          </div>
        </div>

        <div class="checkout-card">
          <div class="checkout-section__header">
            <div>
              <p class="checkout-section__step">Paso 2</p>
              <h2>Dirección de envío</h2>
            </div>
            <span class="checkout-section__hint">Entrega y referencia</span>
          </div>

          <div class="checkout-grid checkout-grid--3">
            <div class="checkout-field">
              <label for="department">Departamento <span>*</span></label>
              <input
                id="department"
                v-model="form.department"
                type="text"
                placeholder="Ej. Lima"
              />
              <small v-if="errors.department" class="checkout-error">{{ errors.department }}</small>
            </div>

            <div class="checkout-field">
              <label for="province">Provincia <span>*</span></label>
              <input
                id="province"
                v-model="form.province"
                type="text"
                placeholder="Ej. Lima"
              />
              <small v-if="errors.province" class="checkout-error">{{ errors.province }}</small>
            </div>

            <div class="checkout-field">
              <label for="district">Distrito <span>*</span></label>
              <input
                id="district"
                v-model="form.district"
                type="text"
                placeholder="Ej. San Juan de Lurigancho"
              />
              <small v-if="errors.district" class="checkout-error">{{ errors.district }}</small>
            </div>
          </div>

          <div class="checkout-field">
            <label for="address_line1">Dirección principal <span>*</span></label>
            <input
              id="address_line1"
              v-model="form.address_line1"
              type="text"
              placeholder="Av., Jr., Calle, número, urbanización"
            />
            <small v-if="errors.address_line1" class="checkout-error">{{ errors.address_line1 }}</small>
          </div>

          <div class="checkout-field">
            <label for="address_line2">Dirección adicional</label>
            <input
              id="address_line2"
              v-model="form.address_line2"
              type="text"
              placeholder="Interior, piso, oficina, lote, etc."
            />
          </div>

          <div class="checkout-field">
            <label for="reference_text">Referencia</label>
            <input
              id="reference_text"
              v-model="form.reference_text"
              type="text"
              placeholder="Ej. Frente al mercado, casa azul, portón negro"
            />
          </div>

          <div class="checkout-field">
            <label for="notes">Notas del pedido</label>
            <textarea
              id="notes"
              v-model="form.notes"
              rows="4"
              placeholder="Escribe aquí alguna indicación adicional para tu pedido"
            />
          </div>
        </div>

        <div class="checkout-card">
          <div class="checkout-section__header">
            <div>
              <p class="checkout-section__step">Paso 3</p>
              <h2>Método de pago</h2>
            </div>
            <span class="checkout-section__hint">Selecciona cómo pagarás</span>
          </div>

          <div class="checkout-payment">
            <label class="checkout-radio checkout-radio--active">
              <input
                v-model="form.payment_method"
                type="radio"
                value="cash_on_delivery"
              />
              <div class="checkout-radio__content">
                <strong>Pago contra entrega</strong>
                <span>Coordinaremos el pago al momento de la entrega.</span>
              </div>
            </label>
          </div>
        </div>

        <div class="checkout-card checkout-card--trust">
          <div class="checkout-trust">
            <div class="checkout-trust__item">
              <strong>Compra segura</strong>
              <span>Tus datos se usan solo para procesar el pedido.</span>
            </div>
            <div class="checkout-trust__item">
              <strong>Confirmación rápida</strong>
              <span>Te contactaremos para validar envío y disponibilidad.</span>
            </div>
          </div>
        </div>

        <div class="checkout-card checkout-card--mobile">
          <div class="checkout-mobile-total">
            <span>Total a pagar</span>
            <strong>{{ formatPrice(subtotal) }}</strong>
          </div>

          <button class="checkout-submit" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Procesando...' : 'Confirmar pedido' }}
          </button>
        </div>
      </form>

      <aside class="checkout-summary">
        <div class="checkout-card checkout-summary__card">
          <div class="checkout-summary__top">
            <h2>Resumen del pedido</h2>
            <span>{{ items.length }} {{ items.length === 1 ? 'ítem' : 'ítems' }}</span>
          </div>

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
                  x{{ item.quantity }}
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
              <strong class="checkout-summary__muted">Por coordinar</strong>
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

          <p class="checkout-summary__note">
            Al confirmar, registraremos tu pedido y nos pondremos en contacto contigo para coordinar el envío.
          </p>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.checkout-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 40px 20px 64px;
  background: #f8fafc;
}

.checkout-page__hero {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 28px;
}

.checkout-page__eyebrow {
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #dc2626;
}

.checkout-page__hero h1 {
  margin: 0 0 10px;
  font-size: 36px;
  line-height: 1.1;
  color: #111827;
}

.checkout-page__subtitle {
  margin: 0;
  max-width: 720px;
  color: #6b7280;
  font-size: 16px;
  line-height: 1.6;
}

.checkout-page__badge {
  flex-shrink: 0;
  padding: 10px 14px;
  border-radius: 999px;
  background: #fff;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  font-weight: 700;
  color: #111827;
}

.checkout-page__empty {
  border: 1px dashed #d1d5db;
  border-radius: 24px;
  padding: 56px 24px;
  background: #fff;
  text-align: center;
}

.checkout-page__empty-icon {
  font-size: 38px;
  margin-bottom: 12px;
}

.checkout-page__empty h2 {
  margin: 0 0 10px;
  font-size: 28px;
  color: #111827;
}

.checkout-page__empty p {
  margin: 0;
  color: #6b7280;
}

.checkout-page__empty-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 18px;
  min-height: 48px;
  padding: 0 18px;
  border-radius: 14px;
  text-decoration: none;
  font-weight: 800;
  color: #fff;
  background: #dc2626;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.checkout-page__empty-link:hover {
  opacity: 0.95;
  transform: translateY(-1px);
}

.checkout-page__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 390px;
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
  border-radius: 22px;
  padding: 26px;
  margin-bottom: 20px;
  box-shadow: 0 8px 30px rgba(15, 23, 42, 0.04);
}

.checkout-section__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid #f1f5f9;
}

.checkout-section__step {
  margin: 0 0 6px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #dc2626;
}

.checkout-card h2 {
  margin: 0;
  font-size: 22px;
  color: #111827;
}

.checkout-section__hint {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  background: #f8fafc;
  color: #64748b;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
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

.checkout-field label span {
  color: #dc2626;
}

.checkout-field input,
.checkout-field textarea {
  width: 100%;
  border: 1px solid #d1d5db;
  border-radius: 14px;
  padding: 14px 16px;
  font: inherit;
  outline: none;
  background: #fff;
  color: #111827;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease,
    transform 0.15s ease;
}

.checkout-field input::placeholder,
.checkout-field textarea::placeholder {
  color: #9ca3af;
}

.checkout-field input:hover,
.checkout-field textarea:hover {
  border-color: #9ca3af;
}

.checkout-field input:focus,
.checkout-field textarea:focus {
  border-color: #dc2626;
  box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.12);
  background: #fff;
}

.checkout-error {
  color: #b91c1c;
  font-size: 13px;
  font-weight: 600;
}

.checkout-payment {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.checkout-radio {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.checkout-radio:hover {
  border-color: #dc2626;
  background: #fff7f7;
}

.checkout-radio--active {
  border-color: #fecaca;
  background: #fff7f7;
}

.checkout-radio input {
  margin-top: 4px;
}

.checkout-radio__content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.checkout-radio__content strong {
  color: #111827;
}

.checkout-radio__content span {
  font-size: 14px;
  color: #6b7280;
}

.checkout-card--trust {
  background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
}

.checkout-trust {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.checkout-trust__item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  border-radius: 16px;
  background: #f8fafc;
}

.checkout-trust__item strong {
  font-size: 14px;
  color: #111827;
}

.checkout-trust__item span {
  font-size: 13px;
  color: #6b7280;
  line-height: 1.5;
}

.checkout-summary__card {
  position: sticky;
  top: 24px;
}

.checkout-summary__top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  margin-bottom: 18px;
}

.checkout-summary__top h2 {
  margin: 0;
}

.checkout-summary__top span {
  font-size: 13px;
  font-weight: 700;
  color: #64748b;
}

.checkout-summary__items {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 22px;
}

.checkout-summary__item {
  display: grid;
  grid-template-columns: 76px 1fr auto;
  gap: 14px;
  align-items: start;
  padding-bottom: 14px;
  border-bottom: 1px solid #f1f5f9;
}

.checkout-summary__item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.checkout-summary__image {
  width: 76px;
  height: 76px;
  object-fit: contain;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid #eef2f7;
}

.checkout-summary__info {
  min-width: 0;
}

.checkout-summary__name {
  display: inline-block;
  text-decoration: none;
  font-weight: 800;
  color: #111827;
  line-height: 1.35;
  margin-bottom: 6px;
}

.checkout-summary__name:hover {
  color: #dc2626;
}

.checkout-summary__meta,
.checkout-summary__qty {
  margin: 0 0 4px;
  font-size: 13px;
  color: #6b7280;
}

.checkout-summary__side {
  white-space: nowrap;
  font-size: 15px;
  color: #111827;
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
  color: #374151;
}

.checkout-summary__muted {
  color: #64748b;
}

.checkout-summary__row--total {
  font-size: 20px;
  font-weight: 800;
  margin-top: 10px;
  padding-top: 14px;
  border-top: 1px solid #f1f5f9;
  color: #111827;
}

.checkout-submit {
  width: 100%;
  min-height: 54px;
  border: none;
  border-radius: 16px;
  background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(220, 38, 38, 0.22);
  transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
}

.checkout-submit:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 14px 28px rgba(220, 38, 38, 0.28);
}

.checkout-submit:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  box-shadow: none;
}

.checkout-summary__note {
  margin: 14px 0 0;
  font-size: 13px;
  line-height: 1.55;
  color: #6b7280;
}

.checkout-mobile-total {
  display: none;
}

.checkout-card--mobile {
  display: none;
}

@media (max-width: 992px) {
  .checkout-page {
    padding: 28px 16px 110px;
  }

  .checkout-page__hero {
    flex-direction: column;
    margin-bottom: 20px;
  }

  .checkout-page__hero h1 {
    font-size: 30px;
  }

  .checkout-page__layout {
    grid-template-columns: 1fr;
  }

  .checkout-summary__card {
    position: static;
  }

  .checkout-grid--2,
  .checkout-grid--3,
  .checkout-trust {
    grid-template-columns: 1fr;
  }

  .checkout-submit--desktop {
    display: none;
  }

  .checkout-card--mobile {
    display: block;
    position: sticky;
    bottom: 12px;
    z-index: 20;
    border-radius: 20px;
    box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12);
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(10px);
  }

  .checkout-mobile-total {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 14px;
  }

  .checkout-mobile-total span {
    font-size: 14px;
    color: #6b7280;
  }

  .checkout-mobile-total strong {
    font-size: 20px;
    color: #111827;
  }
}

@media (max-width: 640px) {
  .checkout-card {
    padding: 20px;
    border-radius: 18px;
  }

  .checkout-section__header {
    flex-direction: column;
    align-items: flex-start;
  }

  .checkout-summary__item {
    grid-template-columns: 64px 1fr;
  }

  .checkout-summary__side {
    grid-column: 2;
    justify-self: end;
  }

  .checkout-summary__image {
    width: 64px;
    height: 64px;
  }
}
</style>