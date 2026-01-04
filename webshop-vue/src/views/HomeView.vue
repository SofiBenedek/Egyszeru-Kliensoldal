<template>
  <div class="container py-4">
    <h1 class="h3 mb-4">Termékek</h1>

    <div class="row g-3">
      <div v-for="p in store.products" :key="p.id" class="col-12 col-sm-6 col-lg-4 col-xl-3">
        <ProductCard :product="p" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from "../stores/productStore";
import ProductCard from "../components/ProductCard.vue";

const store = useProductStore();
</script>
