import { defineStore } from 'pinia'
import type { CartItem } from '../types/cart'
import type { Product } from '../types/product'

const CART_STORAGE_KEY = 'splana_cart'

interface CartState {
  items: CartItem[]
}

function saveCartToStorage(items: CartItem[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
}

function loadCartFromStorage(): CartItem[] {
  if (typeof window === 'undefined') return []

  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []

    const parsed = JSON.parse(raw)

    if (!Array.isArray(parsed)) return []

    return parsed
  } catch (error) {
    console.error('No se pudo leer el carrito desde localStorage', error)
    return []
  }
}

export const useCartStore = defineStore('cart', {
  state: (): CartState => ({
    items: [],
  }),

  getters: {
    itemCount: (state) =>
      state.items.reduce((total, item) => total + item.quantity, 0),

    subtotal: (state) =>
      state.items.reduce((total, item) => total + item.price * item.quantity, 0),

    hasItems: (state) => state.items.length > 0,

    getItemById: (state) => {
      return (productId: number) => state.items.find((item) => item.id === productId)
    },
  },

  actions: {
    hydrateCart() {
      const storedItems = loadCartFromStorage()

      this.items = storedItems
        .filter((item) => item && typeof item.id === 'number')
        .map((item) => ({
          ...item,
          price: Number(item.price ?? 0),
          quantity: Math.max(1, Number(item.quantity ?? 1)),
          available_stock: Math.max(0, Number(item.available_stock ?? 0)),
          in_stock: Boolean(item.in_stock),
        }))
    },

    persistCart() {
      saveCartToStorage(this.items)
    },

    addProduct(product: Product, quantity = 1) {
      if (!product.in_stock || product.available_stock <= 0) {
        return {
          ok: false,
          message: 'Este producto no tiene stock disponible.',
        }
      }

      const safeQuantity = Math.max(1, quantity)

      const existingItem = this.items.find((item) => item.id === product.id)

      if (existingItem) {
        const nextQuantity = existingItem.quantity + safeQuantity

        if (nextQuantity > product.available_stock) {
          existingItem.quantity = product.available_stock
          existingItem.available_stock = product.available_stock
          existingItem.in_stock = product.in_stock
          this.persistCart()

          return {
            ok: false,
            message: `Solo hay ${product.available_stock} unidad(es) disponibles.`,
          }
        }

        existingItem.quantity = nextQuantity
        existingItem.available_stock = product.available_stock
        existingItem.in_stock = product.in_stock
        this.persistCart()

        return {
          ok: true,
          message: 'Cantidad actualizada en el carrito.',
        }
      }

      const newItem: CartItem = {
        id: product.id,
        slug: product.slug,
        code: product.code,
        name: product.name,
        price: Number(product.sale_price ?? product.price ?? 0),
        quantity: Math.min(safeQuantity, product.available_stock),
        main_image: product.main_image ?? null,
        brand_name: product.brand?.name ?? null,
        available_stock: product.available_stock,
        in_stock: product.in_stock,
      }

      this.items.push(newItem)
      this.persistCart()

      return {
        ok: true,
        message: 'Producto agregado al carrito.',
      }
    },

    removeItem(productId: number) {
      this.items = this.items.filter((item) => item.id !== productId)
      this.persistCart()
    },

    incrementItem(productId: number) {
      const item = this.items.find((item) => item.id === productId)
      if (!item) return

      if (item.quantity >= item.available_stock) return

      item.quantity += 1
      this.persistCart()
    },

    decrementItem(productId: number) {
      const item = this.items.find((item) => item.id === productId)
      if (!item) return

      if (item.quantity <= 1) {
        this.removeItem(productId)
        return
      }

      item.quantity -= 1
      this.persistCart()
    },

    updateQuantity(productId: number, quantity: number) {
      const item = this.items.find((item) => item.id === productId)
      if (!item) return

      const normalizedQuantity = Math.max(1, Math.min(quantity, item.available_stock))
      item.quantity = normalizedQuantity
      this.persistCart()
    },

    clearCart() {
      this.items = []
      this.persistCart()
    },
  },
})