import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import { router } from './router'
import { pinia } from './stores'
import { useCartStore } from './stores/cartStore'

import './style.css'

const app = createApp(App)

app.use(router)
app.use(pinia)

const cartStore = useCartStore()
cartStore.hydrateCart()

app.mount('#app')