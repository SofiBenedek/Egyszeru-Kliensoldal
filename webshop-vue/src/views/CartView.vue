<template>
  <div class="container py-4">
    <h1 class="h3 mb-4">Kosár</h1>

    <div v-if="items.length === 0" class="alert alert-warning d-flex align-items-center justify-content-between">
      <div>A kosár üres.</div>
      <RouterLink to="/" class="btn btn-outline-primary btn-sm">Vissza a termékekhez</RouterLink>
    </div>

    <div v-else class="card shadow-sm">
      <div class="table-responsive">
        <table class="table table-striped align-middle mb-0">
          <thead>
            <tr>
              <th>Termék</th>
              <th class="text-end">Egységár</th>
              <th class="text-center">Mennyiség</th>
              <th class="text-end">Részösszeg</th>
              <th class="text-end">Műveletek</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="i in items" :key="i.productId">
              <td class="fw-semibold">
                <div class="d-flex align-items-center gap-2">
                  <img :src="i.image" :alt="i.name" width="48" height="48" class="rounded border" />
                  <span>{{ i.name }}</span>
                </div>
              </td>

              <td class="text-end">{{ formatFt(i.price) }}</td>

              <td class="text-center" style="min-width: 180px;">
                <div class="btn-group" role="group">
                  <button class="btn btn-outline-secondary" @click="store.decreaseQty(i.productId)">-</button>
                  <button class="btn btn-outline-secondary" disabled>{{ i.quantity }}</button>
                  <button class="btn btn-outline-secondary" @click="store.increaseQty(i.productId)">+</button>
                </div>
              </td>

              <td class="text-end">{{ formatFt(i.subtotal) }}</td>

              <td class="text-end">
                <button class="btn btn-outline-danger btn-sm" @click="store.removeFromCart(i.productId)">
                  Törlés
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card-body d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 border-top">
        <div class="fw-semibold">
          Végösszeg: <span class="fs-5">{{ formatFt(store.cartTotal) }}</span>
        </div>

        <div class="d-flex gap-2">
          <RouterLink to="/" class="btn btn-outline-primary">Tovább vásárolok</RouterLink>
          <button class="btn btn-outline-secondary" @click="store.resetAll()">Kosár ürítése</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useProductStore } from "../stores/productStore";

const store = useProductStore();
const items = computed(() => store.cartItemsDetailed);

function formatFt(n) {
  return new Intl.NumberFormat("hu-HU").format(n) + " Ft";
}
</script>
