<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

const orderId = route.query.order_id
const orderNumber = route.query.order_number
</script>

<template>
  <section class="thank-you-page">
    <div class="thank-you-card">
      <div class="thank-you-card__icon">✓</div>

      <h1>¡Pedido registrado correctamente!</h1>

      <p class="thank-you-card__text">
        Hemos recibido tu pedido y pronto nos pondremos en contacto contigo para
        coordinar la entrega.
      </p>

      <div
        v-if="orderId || orderNumber"
        class="thank-you-card__order"
      >
        <p v-if="orderNumber">
          Número de pedido:
          <strong>{{ orderNumber }}</strong>
        </p>

        <p v-else-if="orderId">
          ID del pedido:
          <strong>{{ orderId }}</strong>
        </p>
      </div>

      <div class="thank-you-card__actions">
        <router-link to="/catalogo" class="thank-you-card__primary">
          Seguir comprando
        </router-link>

        <router-link to="/" class="thank-you-card__secondary">
          Ir al inicio
        </router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.thank-you-page {
  min-height: calc(100vh - 120px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 20px;
}

.thank-you-card {
  width: 100%;
  max-width: 700px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  padding: 40px 28px;
  text-align: center;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.06);
}

.thank-you-card__icon {
  width: 72px;
  height: 72px;
  margin: 0 auto 20px;
  border-radius: 999px;
  background: #dcfce7;
  color: #15803d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: 900;
}

.thank-you-card h1 {
  margin: 0 0 14px;
  font-size: 32px;
  line-height: 1.15;
  color: #111827;
}

.thank-you-card__text {
  margin: 0 auto 20px;
  max-width: 540px;
  color: #4b5563;
  line-height: 1.7;
  font-size: 16px;
}

.thank-you-card__order {
  margin: 0 auto 24px;
  padding: 14px 16px;
  max-width: 420px;
  border-radius: 16px;
  background: #f9fafb;
  color: #111827;
}

.thank-you-card__order p {
  margin: 0;
}

.thank-you-card__actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.thank-you-card__primary,
.thank-you-card__secondary {
  min-width: 180px;
  min-height: 48px;
  padding: 0 18px;
  border-radius: 14px;
  font-weight: 800;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.thank-you-card__primary {
  background: #dc2626;
  color: #fff;
}

.thank-you-card__secondary {
  border: 1px solid #d1d5db;
  background: #fff;
  color: #111827;
}

@media (max-width: 640px) {
  .thank-you-card {
    padding: 32px 20px;
  }

  .thank-you-card h1 {
    font-size: 26px;
  }

  .thank-you-card__actions {
    flex-direction: column;
  }

  .thank-you-card__primary,
  .thank-you-card__secondary {
    width: 100%;
  }
}
</style>