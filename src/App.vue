<script setup>
import Navbar from './components/Navbar.vue';
import { RouterView } from 'vue-router';
import { onMounted } from 'vue';
import { useGlobalStore } from './stores/counter';

const globalStore = useGlobalStore();

onMounted(() => {
  const token = localStorage.getItem('token');
  if (token) {
    globalStore.getUserDetails(token);
  }
});
</script>

<template>
  <Navbar />
  <RouterView />
</template>

<style scoped></style>