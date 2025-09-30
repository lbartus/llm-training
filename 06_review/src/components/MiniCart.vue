<template>
  <div class="fixed bottom-4 left-4 z-50 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-4">
    <h3 class="text-base font-semibold text-gray-900 dark:text-white mb-2">🛒 Cart</h3>
    <div v-if="cart.items.length === 0" class="text-sm text-gray-500 dark:text-gray-400">Cart is empty.</div>
    <div v-else>
      <div v-for="item in cart.items" :key="item.product_id" class="flex justify-between items-center py-1.5 group hover:bg-gray-50 dark:hover:bg-gray-700/50 -mx-2 px-2 rounded transition-colors">
        <div>
          <span class="font-medium text-gray-900 dark:text-white">{{ item.product.name }}</span>
          <span class="text-xs text-gray-500 dark:text-gray-400 ml-1">@ ${{ item.product.price.toFixed(2) }}</span>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-xs text-gray-500 dark:text-gray-400 min-w-[1.5rem] text-center">x{{ item.quantity }}</span>
          <span class="text-sm font-medium text-gray-900 dark:text-white">${{ (item.product.price * item.quantity).toFixed(2) }}</span>
          <button 
            @click="cartStore.removeFromCart(item.product_id)"
            class="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-red-100 dark:hover:bg-red-900/50 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-all"
            title="Remove one item"
          >
            <span class="sr-only">Remove one item</span>
            <span class="text-base font-medium">−</span>
          </button>
        </div>
      </div>
      <div class="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2 flex justify-between items-center">
        <span class="font-semibold text-gray-900 dark:text-white">Total</span>
        <span class="font-semibold text-gray-900 dark:text-white">${{ cart.total.toFixed(2) }}</span>
      </div>
    </div>
    <div v-if="error" class="text-xs text-red-500 mt-2">{{ error }}</div>
  </div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const { cart, error } = storeToRefs(cartStore)
</script>

<style scoped>
.dark .dark\:bg-gray-800 {
  background-color: rgba(31, 41, 55, 0.95);
}
.transition-colors {
  transition-property: background-color, border-color, color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
</style>
