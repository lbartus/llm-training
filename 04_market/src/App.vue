<script setup lang="ts">
import ProductManager from './components/ProductManager.vue'
</script>

<template>
  <div>
    <header>
      <h1>Market UI</h1>
    </header>
    <main>
      <ProductManager />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

header {
  background-color: #1e40af;
  color: white;
  padding: 1rem;
  text-align: center;
}

main {
  padding: 1rem;
}
</style>
