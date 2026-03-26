<script setup lang="ts">
import AppHeader from './components/layout/AppHeader.vue'
import AppToast from './components/ui/AppToast.vue'
import CartDrawer from './components/cart/CartDrawer.vue';
</script>

<template>
  <div class="aoo-layout">
    <AppHeader />
  
    <main class="app-main">
      <router-view />
    </main>
  
    <CartDrawer />
    <AppToast />
  </div>
</template>

<style>
.app-main {
  min-height: calc(100vh - 80px);
}
</style>