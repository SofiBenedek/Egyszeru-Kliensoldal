<template>
  <div class="toast-container position-fixed bottom-0 end-0 p-3" style="z-index: 1080;">
    <div ref="toastEl" class="toast align-items-center" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body">
          {{ message }}
        </div>
        <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from "vue";
import { useProductStore } from "../stores/productStore";

// Bootstrap Toast osztály a globálisan importált bundle-ből elérhető
const store = useProductStore();

const toastEl = ref(null);
const message = computed(() => store.lastToastMessage);

watch(
  () => store.lastToastMessage,
  async (val) => {
    if (!val) return;
    await nextTick();
    // eslint-disable-next-line no-undef
    const t = window.bootstrap.Toast.getOrCreateInstance(toastEl.value, { delay: 2000 });
    t.show();
  }
);
</script>
