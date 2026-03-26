import { defineStore } from 'pinia'

export type ToastType = 'success' | 'error' | 'info'

interface Toast {
  id: number
  message: string
  type: ToastType
}

interface ToastState {
  toasts: Toast[]
}

let idCounter = 1

export const useToastStore = defineStore('toast', {
  state: (): ToastState => ({
    toasts: [],
  }),

  actions: {
    show(message: string, type: ToastType = 'info', duration = 3000) {
      const id = idCounter++

      this.toasts.push({
        id,
        message,
        type,
      })

      setTimeout(() => {
        this.remove(id)
      }, duration)
    },

    remove(id: number) {
      this.toasts = this.toasts.filter((t) => t.id !== id)
    },
  },
})