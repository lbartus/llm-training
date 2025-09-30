<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-xl font-normal text-primary">Product Management</h1>
      <div class="flex space-x-4">
        <div class="relative flex-1">
          <input
            type="text"
            placeholder="Search products..."
            class="w-96 rounded-sm bg-gray-50 px-9 py-2 text-sm text-primary placeholder-secondary"
            v-model="searchQuery"
          />
          <MagnifyingGlassIcon class="absolute left-3 top-2.5 h-4 w-4 text-primary" />
        </div>
        <button
          @click="showAddDialog = true"
          class="inline-flex items-center rounded-sm bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          Add Product
          <PlusIcon class="ml-2 h-4 w-4" />
        </button>
      </div>
    </div>

    <div class="grid grid-cols-4 gap-6">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="rounded-lg border border-gray-200 bg-card p-4 flex flex-col min-h-[200px]"
      >
        <div class="mb-4 flex justify-between items-start">
          <h4 class="text-base font-normal text-primary">{{ product.name }}</h4>
          <button
            :disabled="product.stock === 0 || cartStore.loading"
            @click="handleAddToCart(product)"
            class="inline-flex items-center rounded-sm bg-success hover:bg-success-hover disabled:opacity-50 disabled:cursor-not-allowed px-2 py-1.5 text-xs font-medium text-white min-w-[28px] justify-center z-10"
          >
            <PlusIcon class="h-4 w-4" />
          </button>
        </div>
        <div class="space-y-4 flex-grow">
          <p class="text-sm text-secondary">{{ product.description }}</p>
          <div class="flex items-center justify-between">
            <span class="text-sm text-secondary">Stock: {{ product.stock }}</span>
            <span class="text-sm font-medium text-primary">${{ product.price.toFixed(2) }}</span>
          </div>
        </div>
        <div class="flex items-center gap-2 mt-auto pt-4">
          <button
            @click="viewProduct(product)"
            class="inline-flex items-center rounded-sm border border-gray-200 px-4 py-1.5 text-xs font-medium text-primary"
          >
            View
            <EyeIcon class="ml-2 h-3.5 w-3.5" />
          </button>
          <button
            @click="editProduct(product)"
            class="inline-flex items-center rounded-sm border border-gray-200 px-4 py-1.5 text-xs font-medium text-primary"
          >
            Edit
            <PencilSquareIcon class="ml-2 h-3.5 w-3.5" />
          </button>
          <button
            @click="deleteProduct(product)"
            class="inline-flex items-center rounded-sm bg-danger px-2 py-1.5"
          >
            <TrashIcon class="h-3.5 w-3.5 text-white" />
          </button>

        </div>
      </div>
    </div>

  <!-- Mini Cart -->
  <MiniCart />
  <!-- Add Product Dialog -->
    <DialogComponent v-model="showAddDialog" title="Add New Product">
      <form @submit.prevent="handleAddProduct" class="space-y-4">
        <div class="space-y-2">
          <label class="block text-xs font-medium text-primary">Product Name</label>
          <input
            v-model="newProduct.name"
            type="text"
            class="w-full rounded-sm bg-gray-50 px-3 py-2 text-sm"
            placeholder="Enter product name"
          />
        </div>
        <div class="space-y-2">
          <label class="block text-xs font-medium text-primary">Description</label>
          <textarea
            v-model="newProduct.description"
            rows="3"
            class="w-full rounded-sm bg-gray-50 px-3 py-2 text-sm"
            placeholder="Enter product description"
          />
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-2">
            <label class="block text-xs font-medium text-primary">Price ($)</label>
            <input
              v-model.number="newProduct.price"
              type="number"
              step="0.01"
              class="w-full rounded-sm bg-gray-50 px-3 py-2 text-sm"
              placeholder="0.00"
            />
          </div>
          <div class="space-y-2">
            <label class="block text-xs font-medium text-primary">Stock</label>
            <input
              v-model.number="newProduct.stock"
              type="number"
              class="w-full rounded-sm bg-gray-50 px-3 py-2 text-sm"
              placeholder="0"
            />
          </div>
        </div>
        <div class="mt-6 flex justify-end space-x-3">
          <button
            type="button"
            @click="showAddDialog = false"
            class="rounded-sm border border-gray-200 px-4 py-2 text-xs font-medium text-primary"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="rounded-sm bg-primary px-4 py-2 text-xs font-medium text-white"
          >
            Add Product
          </button>
        </div>
      </form>
    </DialogComponent>

    <!-- Edit Product Dialog -->
    <DialogComponent v-model="showEditDialog" title="Edit Product">
      <form v-if="editingProduct" @submit.prevent="handleUpdateProduct" class="space-y-4">
        <div class="space-y-2">
          <label class="block text-xs font-medium text-primary">Product Name</label>
          <input
            v-model="editingProduct.name"
            type="text"
            class="w-full rounded-sm bg-gray-50 px-3 py-2 text-sm"
          />
        </div>
        <div class="space-y-2">
          <label class="block text-xs font-medium text-primary">Description</label>
          <textarea
            v-model="editingProduct.description"
            rows="3"
            class="w-full rounded-sm bg-gray-50 px-3 py-2 text-sm"
          />
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-2">
            <label class="block text-xs font-medium text-primary">Price ($)</label>
            <input
              v-model.number="editingProduct.price"
              type="number"
              step="0.01"
              class="w-full rounded-sm bg-gray-50 px-3 py-2 text-sm"
            />
          </div>
          <div class="space-y-2">
            <label class="block text-xs font-medium text-primary">Stock</label>
            <input
              v-model.number="editingProduct.stock"
              type="number"
              class="w-full rounded-sm bg-gray-50 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div class="mt-6 flex justify-end space-x-3">
          <button
            type="button"
            @click="showEditDialog = false"
            class="rounded-sm border border-gray-200 px-4 py-2 text-xs font-medium text-primary"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="rounded-sm bg-primary px-4 py-2 text-xs font-medium text-white"
          >
            Update Product
          </button>
        </div>
      </form>
    </DialogComponent>

    <!-- View Product Dialog -->
    <DialogComponent v-model="showViewDialog" title="Product Details">
      <div v-if="selectedProduct" class="space-y-6">
        <div>
          <h2 class="text-lg font-medium text-primary">{{ selectedProduct.name }}</h2>
          <div class="mt-4">
            <div class="prose text-base text-secondary">{{ selectedProduct.description }}</div>
          </div>
        </div>
        <hr class="border-gray-200" />
        <div class="grid grid-cols-2 gap-4">
          <div>
            <p class="text-sm text-secondary">Price:</p>
            <p class="mt-1 text-sm font-medium text-primary">
              ${{ selectedProduct.price.toFixed(2) }}
            </p>
          </div>
          <div>
            <p class="text-sm text-secondary">Stock:</p>
            <p class="mt-1 text-sm text-primary">{{ selectedProduct.stock }} units</p>
          </div>
        </div>
        <div class="mt-2">
          <p class="text-sm text-secondary">Product ID:</p>
          <p class="mt-1 text-xs text-primary">{{ selectedProduct.id }}</p>
        </div>
      </div>
    </DialogComponent>

    <!-- Delete Product Dialog -->
    <DialogComponent v-model="showDeleteDialog" title="Delete Product">
      <div v-if="selectedProduct" class="space-y-4">
        <p class="text-sm text-secondary">
          Are you sure you want to delete "{{ selectedProduct.name }}"? This action cannot be
          undone.
        </p>
        <div class="mt-6 flex justify-end space-x-3">
          <button
            type="button"
            @click="showDeleteDialog = false"
            class="rounded-sm border border-gray-200 px-4 py-2 text-xs font-medium text-primary"
          >
            Cancel
          </button>
          <button
            @click="handleDeleteProduct"
            class="rounded-sm bg-danger px-4 py-2 text-xs font-medium text-white"
          >
            Delete Product
          </button>
        </div>
      </div>
    </DialogComponent>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  MagnifyingGlassIcon,
  PlusIcon,
  EyeIcon,
  PencilSquareIcon,
  TrashIcon
} from '@heroicons/vue/24/outline'
import { useProductStore } from '@/stores/products'
import type { Product } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import MiniCart from './MiniCart.vue'
import DialogComponent from './DialogComponent.vue'

const store = useProductStore()
const cartStore = useCartStore()
const searchQuery = ref('')
const showAddDialog = ref(false)
const showEditDialog = ref(false)
const showViewDialog = ref(false)
const showDeleteDialog = ref(false)
const selectedProduct = ref<Product | null>(null)
const editingProduct = ref<Product | null>(null)

const newProduct = ref({
  name: '',
  description: '',
  price: 0,
  stock: 0
})

const filteredProducts = computed(() => {
  const query = searchQuery.value.toLowerCase()
  return store.products.filter(
    product =>
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
  )
})

onMounted(async () => {
  await store.fetchProducts()
  await cartStore.fetchCart()
  cartStore.loadCartFromStorage()
})

function viewProduct(product: Product) {
  selectedProduct.value = product
  showViewDialog.value = true
}

function editProduct(product: Product) {
  editingProduct.value = { ...product }
  showEditDialog.value = true
}

function deleteProduct(product: Product) {
  selectedProduct.value = product
  showDeleteDialog.value = true
}

async function handleAddProduct() {
  try {
    await store.addProduct(newProduct.value)
    showAddDialog.value = false
    newProduct.value = {
      name: '',
      description: '',
      price: 0,
      stock: 0
    }
  } catch (error) {
    console.error('Failed to add product:', error)
  }
}

async function handleUpdateProduct() {
  if (!editingProduct.value) return

  try {
    await store.updateProduct(editingProduct.value.id, editingProduct.value)
    showEditDialog.value = false
    editingProduct.value = null
  } catch (error) {
    console.error('Failed to update product:', error)
  }
}

async function handleDeleteProduct() {
  if (!selectedProduct.value) return

  try {
    await store.deleteProduct(selectedProduct.value.id)
    showDeleteDialog.value = false
    selectedProduct.value = null
  } catch (error) {
    console.error('Failed to delete product:', error)
  }
}

async function handleAddToCart(product: Product) {
  try {
    await cartStore.addToCart(product.id, 1)
    await store.fetchProducts() // refresh stock
  } catch (e) {
    // error handled in cartStore
  }
}
</script>
