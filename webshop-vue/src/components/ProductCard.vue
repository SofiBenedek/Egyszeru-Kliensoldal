<template>
  <div class="card h-100 shadow-sm">
    <img :src="product.image" class="card-img-top" :alt="product.name" />

    <div class="card-body d-flex flex-column">
      <h5 class="card-title">{{ product.name }}</h5>

      <p class="card-text mb-2">
        <span class="fw-semibold">{{ formatFt(product.price) }}</span>
      </p>

      <p class="card-text mb-3">
        <span v-if="product.stock > 0" class="text-success">
          Raktáron: {{ product.stock }} db
        </span>
        <span v-else class="text-danger fw-semibold">
          Nincs készleten
        </span>
      </p>

      <button
        class="btn btn-primary mt-auto"
        :disabled="product.stock <= 0"
        @click="store.addToCart(product.id)"
      >
        Kosárba
      </button>
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from "../stores/productStore";

const props = defineProps({
  product: { type: Object, required: true },
});

const store = useProductStore();

function formatFt(n) {
  return new Intl.NumberFormat("hu-HU").format(n) + " Ft";
}
</script>
