import { defineStore } from 'pinia'

interface UiState {
  isCartDrawerOpen: boolean
}

export const useUiStore = defineStore('ui', {
  state: (): UiState => ({
    isCartDrawerOpen: false,
  }),

  actions: {
    openCartDrawer() {
      this.isCartDrawerOpen = true
    },

    closeCartDrawer() {
      this.isCartDrawerOpen = false
    },

    toggleCartDrawer() {
      this.isCartDrawerOpen = !this.isCartDrawerOpen
    },
  },
})