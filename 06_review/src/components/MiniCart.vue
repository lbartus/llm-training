<template>
  <div class="fixed bottom-4 left-4 z-50 w-80 bg-card border border-gray-700 rounded-lg shadow-lg p-4">
    <h3 class="text-base font-semibold text-primary mb-2">🛒 Cart</h3>
    <div v-if="cart.items.length === 0" class="text-sm text-secondary">Cart is empty.</div>
    <div v-else>
      <div v-for="item in cart.items" :key="item.product_id" class="flex justify-between items-center py-1">
        <div>
          <span class="font-medium text-primary">{{ item.product.name }}</span>
          <span class="text-xs text-secondary"> @ ${{ item.product.price.toFixed(2) }}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs text-secondary">x{{ item.quantity }}</span>
          <span class="text-xs text-primary">${{ (item.product.price * item.quantity).toFixed(2) }}</span>
        </div>
      </div>
      <div class="border-t border-gray-600 mt-2 pt-2 flex justify-between items-center">
        <span class="font-semibold text-primary">Total</span>
        <span class="font-semibold text-primary">${{ cart.total.toFixed(2) }}</span>
      </div>
    </div>
    <div v-if="error" class="text-xs text-danger mt-2">{{ error }}</div>
  </div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const { cart, error } = storeToRefs(cartStore)
</script>

<style scoped>
.bg-card {
  background: rgba(30, 32, 36, 0.95);
}
.text-danger {
  color: #e53e3e;
}
</style>
