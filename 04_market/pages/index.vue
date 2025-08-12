<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Product Management</h1>

    <!-- Error Alert -->
    <UAlert v-if="store.error" color="red" class="mb-4">
      {{ store.error }}
    </UAlert>

    <!-- Add Product Form -->
    <div class="mb-8 p-4 bg-gray-50 rounded-lg">
      <h2 class="text-xl font-semibold mb-4">Add New Product</h2>
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <UInput
          v-model="newProduct.name"
          label="Product Name"
          required
        />
        <UInput
          v-model="newProduct.price"
          type="number"
          label="Price"
          required
          min="0"
          step="0.01"
        />
        <UButton
          type="submit"
          color="primary"
          :loading="store.loading"
        >
          Add Product
        </UButton>
      </form>
    </div>

    <!-- Products List -->
    <div>
      <h2 class="text-xl font-semibold mb-4">Products</h2>
      <UButton
        @click="store.fetchProducts"
        color="gray"
        class="mb-4"
        :loading="store.loading"
      >
        Refresh Products
      </UButton>

      <div v-if="store.loading">Loading...</div>
      <div v-else-if="store.products.length === 0" class="text-gray-500">
        No products found.
      </div>
      <div v-else class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <UCard
          v-for="product in store.products"
          :key="product.id"
          class="relative"
        >
          <template #header>
            <h3 class="text-lg font-semibold">{{ product.name }}</h3>
          </template>
          <p class="text-lg font-bold text-primary">${{ product.price }}</p>
          <template #footer>
            <UButton
              color="red"
              variant="soft"
              @click="handleDelete(product.id)"
              size="sm"
            >
              Delete
            </UButton>
          </template>
        </UCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProductStore } from '~/stores/products'
import { ref, onMounted } from 'vue'

const store = useProductStore()

const newProduct = ref({
  name: '',
  price: 0
})

const handleSubmit = async () => {
  await store.createProduct(newProduct.value)
  if (!store.error) {
    newProduct.value = { name: '', price: 0 }
  }
}

const handleDelete = async (id: number) => {
  if (confirm('Are you sure you want to delete this product?')) {
    await store.deleteProduct(id)
  }
}

onMounted(() => {
  store.fetchProducts()
})
</script>
