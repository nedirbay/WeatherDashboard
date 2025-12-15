<script setup lang="ts">
import { RouterView } from 'vue-router'
// We will add global components like a Header here later if needed
</script>

<template>
  <div class="app-container">
    <RouterView />
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
}
</style>
