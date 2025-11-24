<script setup>
import AppLayout from '@/components/layout/AppLayout.vue'
</script>

<template>
  <AppLayout>
    <router-view />
  </AppLayout>
</template>

<style>
/* Global styles */
#app {
  height: 100vh;
  width: 100vw;
  overflow: hidden;
}
</style>
