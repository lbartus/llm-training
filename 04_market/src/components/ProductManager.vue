<template>
  <div class="container">
    <h1>Product Management</h1>

    <!-- Error Alert -->
    <div v-if="error" class="alert alert-error">
      {{ error }}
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
        <button type="submit" :disabled="loading">
          {{ loading ? 'Adding...' : 'Add Product' }}
        </button>
      </form>
    </div>

    <!-- Products List -->
    <div class="products-list">
      <h2>Products</h2>
      <button @click="fetchProducts" :disabled="loading">
        {{ loading ? 'Loading...' : 'Refresh Products' }}
      </button>

      <div v-if="loading" class="loading">Loading...</div>
      <div v-else-if="products.length === 0" class="no-products">
        No products found.
      </div>
      <div v-else class="products-grid">
        <div v-for="product in products" :key="product.id" class="product-card">
          <div v-if="editingProduct?.id === product.id">
            <form @submit.prevent="handleUpdate(product.id)" class="edit-form">
              <div class="form-group">
                <label for="edit-name">Name</label>
                <input
                  id="edit-name"
                  v-model="editingProduct.name"
                  type="text"
                  required
                />
              </div>
              <div class="form-group">
                <label for="edit-price">Price</label>
                <input
                  id="edit-price"
                  v-model.number="editingProduct.price"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                />
              </div>
              <div class="form-group">
                <label for="edit-stock">Stock</label>
                <input
                  id="edit-stock"
                  v-model.number="editingProduct.stock"
                  type="number"
                  min="0"
                  required
                />
              </div>
              <div class="form-group">
                <label for="edit-description">Description</label>
                <textarea
                  id="edit-description"
                  v-model="editingProduct.description"
                  rows="3"
                ></textarea>
              </div>
              <div class="button-group">
                <button type="submit" :disabled="loading">
                  {{ loading ? 'Saving...' : 'Save' }}
                </button>
                <button type="button" class="cancel-btn" @click="cancelEdit">
                  Cancel
                </button>
              </div>
            </form>
          </div>
          <div v-else>
            <h3>{{ product.name }}</h3>
            <p class="price">${{ product.price }}</p>
            <p class="stock">Stock: {{ product.stock }}</p>
            <p v-if="product.description" class="description">{{ product.description }}</p>
            <div class="button-group">
              <button @click="startEdit(product)" class="edit-btn">
                Edit
              </button>
              <button @click="handleDelete(product.id)" class="delete-btn">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductStore } from '../stores/products'

const productStore = useProductStore()
// Destructure what we need from the store
const { products, loading, error } = storeToRefs(productStore)

const newProduct = ref({
  name: '',
  price: 0,
  stock: 0,
  description: ''
})

const handleSubmit = async () => {
  const productData = {
    name: newProduct.value.name,
    price: Number(newProduct.value.price),
    stock: Number(newProduct.value.stock),
    description: newProduct.value.description || null
  }
  await productStore.createProduct(productData)
  if (!error.value) {
    newProduct.value = { name: '', price: 0, stock: 0, description: '' }
  }
}

interface Product {
  id?: number;
  name: string;
  price: number;
  stock: number;
  description?: string;
}

const editingProduct = ref<Product | null>(null)

const handleDelete = async (id?: number) => {
  if (id && confirm('Are you sure you want to delete this product?')) {
    await productStore.deleteProduct(id)
  }
}

const startEdit = (product: Product) => {
  // Create a clean copy with proper types
  editingProduct.value = {
    id: product.id,
    name: product.name,
    price: Number(product.price),
    stock: Number(product.stock),
    description: product.description || ''
  }
}

const cancelEdit = () => {
  editingProduct.value = null
}

const fetchProducts = () => {
  productStore.fetchProducts()
}

const handleUpdate = async (id: number) => {
  if (!editingProduct.value) return

  try {
    // Only include fields that have actually changed
    const currentProduct = products.value.find(p => p.id === id)
    if (!currentProduct) return

    const updateData: Partial<Product> = {}
    
    if (editingProduct.value.name !== currentProduct.name) {
      updateData.name = editingProduct.value.name
    }
    
    const newPrice = Number(editingProduct.value.price)
    if (newPrice !== currentProduct.price) {
      updateData.price = newPrice
    }
    
    const newStock = Number(editingProduct.value.stock)
    if (newStock !== currentProduct.stock) {
      updateData.stock = newStock
    }
    
    if (editingProduct.value.description !== currentProduct.description) {
      updateData.description = editingProduct.value.description || null
    }
    
    console.log('Submitting update:', updateData);
    if (Object.keys(updateData).length > 0) {
      await productStore.updateProduct(id, updateData)
      
      if (!error.value) {
        editingProduct.value = null
        await productStore.fetchProducts() // Refresh the list after successful update
      }
    } else {
      editingProduct.value = null // No changes, just close edit mode
    }
  } catch (err) {
    console.error('Update submission error:', err)
  }
}

onMounted(() => {
  productStore.fetchProducts()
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
  box-sizing: border-box;
  max-width: 100%;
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

.button-group {
  display: flex;
  gap: 8px;
  margin-top: 12px;
  justify-content: center;
  align-items: center;
}

.edit-btn {
  background-color: #059669;
}

.delete-btn {
  background-color: #ef4444;
}

.cancel-btn {
  background-color: #6b7280;
}

.stock {
  color: rgba(255, 255, 255, 0.7);
  margin: 4px 0;
}

.description {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9em;
  margin-top: 8px;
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
  min-width: 0; /* Prevent flex content from overflowing */
}

.edit-form {
  width: 100%;
}

.edit-form .form-group input,
.edit-form .form-group textarea {
  width: 100%;
  box-sizing: border-box;
  max-width: 100%;
}

.price {
  font-size: 1.25rem;
  font-weight: bold;
  color: #60a5fa;
  margin: 10px 0;
  word-break: break-word;
}

.loading, .no-products {
  text-align: center;
  padding: 20px;
  color: rgba(255, 255, 255, 0.6);
}
</style>
