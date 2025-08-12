<template>
  <div class="container">
    <h1>Product Management</h1>

    <!-- Error Alert -->
    <div v-if="store.error" class="alert alert-error">
      {{ store.error }}
    </div>

    <!-- Add Product Form -->
    <div class="add-product-form">
      <h2>Add New Product</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="name">Product Name</label>
          <input
            id="name"
            v-model="newProduct.name"
            type="text"
            required
          />
        </div>
        <div class="form-group">
          <label for="price">Price</label>
          <input
            id="price"
            v-model="newProduct.price"
            type="number"
            step="0.01"
            min="0"
            required
          />
        </div>
        <div class="form-group">
          <label for="stock">Stock</label>
          <input
            id="stock"
            v-model="newProduct.stock"
            type="number"
            min="0"
            required
          />
        </div>
        <div class="form-group">
          <label for="description">Description (Optional)</label>
          <textarea
            id="description"
            v-model="newProduct.description"
            rows="3"
          ></textarea>
        </div>
        <button type="submit" :disabled="store.loading">
          {{ store.loading ? 'Adding...' : 'Add Product' }}
        </button>
      </form>
    </div>

    <!-- Products List -->
    <div class="products-list">
      <h2>Products</h2>
      <button @click="store.fetchProducts" :disabled="store.loading">
        {{ store.loading ? 'Loading...' : 'Refresh Products' }}
      </button>

      <div v-if="store.loading" class="loading">Loading...</div>
      <div v-else-if="store.products.length === 0" class="no-products">
        No products found.
      </div>
      <div v-else class="products-grid">
        <div v-for="product in store.products" :key="product.id" class="product-card">
          <h3>{{ product.name }}</h3>
          <p class="price">${{ product.price }}</p>
          <button @click="handleDelete(product.id)" class="delete-btn">
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProductStore } from '../stores/products'

const store = useProductStore()

const newProduct = ref({
  name: '',
  price: 0,
  stock: 0,
  description: ''
})

const handleSubmit = async () => {
  await store.createProduct(newProduct.value)
  if (!store.error) {
    newProduct.value = { name: '', price: 0 }
  }
}

const handleDelete = async (id?: number) => {
  if (id && confirm('Are you sure you want to delete this product?')) {
    await store.deleteProduct(id)
  }
}

onMounted(() => {
  store.fetchProducts()
})
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.alert {
  padding: 10px;
  margin: 10px 0;
  border-radius: 4px;
}

.alert-error {
  background-color: #fee2e2;
  color: #dc2626;
  border: 1px solid #dc2626;
}

.add-product-form {
  background-color: rgba(255, 255, 255, 0.05);
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: rgba(255, 255, 255, 0.9);
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.9);
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3b82f6;
  background-color: rgba(255, 255, 255, 0.15);
}

button {
  background-color: #3b82f6;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  background-color: #9ca3af;
  cursor: not-allowed;
}

.delete-btn {
  background-color: #ef4444;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.product-card {
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 15px;
  background-color: rgba(255, 255, 255, 0.05);
}

.price {
  font-size: 1.25rem;
  font-weight: bold;
  color: #60a5fa;
  margin: 10px 0;
}

.loading, .no-products {
  text-align: center;
  padding: 20px;
  color: rgba(255, 255, 255, 0.6);
}
</style>
