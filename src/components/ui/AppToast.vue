<script setup lang="ts">
import { useToastStore } from '../../stores/toastStore'

const toastStore = useToastStore()
</script>

<template>
  <div class="toast-container" aria-live="polite" aria-atomic="true">
    <transition-group name="toast-list" tag="div" class="toast-stack">
      <div
        v-for="toast in toastStore.toasts"
        :key="toast.id"
        class="toast"
        :class="`toast--${toast.type}`"
        role="status"
      >
        <div class="toast__accent" />

        <div class="toast__icon">
          <span v-if="toast.type === 'success'">✓</span>
          <span v-else-if="toast.type === 'error'">!</span>
          <span v-else>i</span>
        </div>

        <div class="toast__content">
          <p class="toast__title">
            {{
              toast.type === 'success'
                ? 'Éxito'
                : toast.type === 'error'
                  ? 'Error'
                  : 'Información'
            }}
          </p>

          <p class="toast__message">
            {{ toast.message }}
          </p>
        </div>

        <button
          type="button"
          class="toast__close"
          aria-label="Cerrar notificación"
          @click="toastStore.remove(toast.id)"
        >
          ✕
        </button>
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  pointer-events: none;
}

.toast-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.toast {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: auto auto 1fr auto;
  align-items: flex-start;
  gap: 12px;
  width: min(380px, calc(100vw - 32px));
  padding: 14px 14px 14px 0;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.14);
  pointer-events: auto;
}

.toast__accent {
  width: 4px;
  align-self: stretch;
  border-radius: 999px;
  margin-left: 0;
}

.toast__icon {
  width: 36px;
  height: 36px;
  margin-top: 2px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-size: 16px;
  font-weight: 900;
  flex-shrink: 0;
}

.toast__content {
  min-width: 0;
}

.toast__title {
  margin: 0 0 4px;
  font-size: 14px;
  line-height: 1.2;
  font-weight: 800;
  color: #111827;
}

.toast__message {
  margin: 0;
  font-size: 14px;
  line-height: 1.45;
  color: #4b5563;
  word-break: break-word;
}

.toast__close {
  width: 34px;
  height: 34px;
  border: none;
  background: transparent;
  border-radius: 10px;
  color: #6b7280;
  cursor: pointer;
  font-size: 14px;
  font-weight: 800;
  transition: background 0.2s ease, color 0.2s ease;
}

.toast__close:hover {
  background: #f3f4f6;
  color: #111827;
}

/* SUCCESS */
.toast--success .toast__accent {
  background: #16a34a;
}

.toast--success .toast__icon {
  background: #dcfce7;
  color: #15803d;
}

/* ERROR */
.toast--error .toast__accent {
  background: #dc2626;
}

.toast--error .toast__icon {
  background: #fee2e2;
  color: #b91c1c;
}

/* INFO */
.toast--info .toast__accent {
  background: #2563eb;
}

.toast--info .toast__icon {
  background: #dbeafe;
  color: #1d4ed8;
}

/* Animaciones */
.toast-list-enter-active,
.toast-list-leave-active {
  transition: all 0.25s ease;
}

.toast-list-enter-from {
  opacity: 0;
  transform: translateX(24px) translateY(-4px);
}

.toast-list-leave-to {
  opacity: 0;
  transform: translateX(24px);
}

.toast-list-move {
  transition: transform 0.25s ease;
}

/* Responsive */
@media (max-width: 640px) {
  .toast-container {
    top: 16px;
    right: 16px;
    left: 16px;
  }

  .toast {
    width: 100%;
    grid-template-columns: auto auto 1fr auto;
    border-radius: 14px;
  }

  .toast__message {
    font-size: 13px;
  }
}
</style>