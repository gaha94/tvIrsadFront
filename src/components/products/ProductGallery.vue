<script setup lang="ts">
const props = defineProps<{
  image?: string | null
  alt: string
}>()

const fallbackImage = 'https://via.placeholder.com/800x600?text=Sin+imagen'
</script>

<template>
  <div class="product-gallery">
    <div class="product-gallery__main">
      <img
        :src="props.image || fallbackImage"
        :alt="props.alt"
        class="product-gallery__image"
      />
    </div>
  </div>
</template>

<style scoped>
.product-gallery {
  background: #fff;
}

.product-gallery__main {
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  overflow: hidden;
  background: #f8fafc;
}

.product-gallery__image {
  width: 100%;
  height: 520px;
  object-fit: contain;
  display: block;
  background: white;
}

@media (max-width: 768px) {
  .product-gallery__image {
    height: 320px;
  }
}
</style>