<template>
  <AppHeader />
  <RouterView />
  <ToastHost />
</template>

<script setup>
import AppHeader from "./components/AppHeader.vue";
import ToastHost from "./components/ToastHost.vue";
</script>
