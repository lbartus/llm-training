import { defineStore } from 'pinia'
import axios from 'axios'

export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
}

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [] as Product[],
    loading: false,
    error: null as string | null,
  }),
  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get('http://localhost:8000/products')
        this.products = response.data
      } catch (error) {
        this.error = 'Failed to fetch products'
        console.error('Error fetching products:', error)
      } finally {
        this.loading = false
      }
    },
    async addProduct(product: Omit<Product, 'id'>) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post('http://localhost:8000/products', product)
        this.products.push(response.data)
      } catch (error) {
        this.error = 'Failed to add product'
        console.error('Error adding product:', error)
        throw error
      } finally {
        this.loading = false
      }
    },
    async updateProduct(id: number, product: Partial<Product>) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.put(`http://localhost:8000/products/${id}`, product)
        const index = this.products.findIndex(p => p.id === id)
        if (index !== -1) {
          this.products[index] = response.data
        }
      } catch (error) {
        this.error = 'Failed to update product'
        console.error('Error updating product:', error)
        throw error
      } finally {
        this.loading = false
      }
    },
    async deleteProduct(id: number) {
      this.loading = true
      this.error = null
      try {
        await axios.delete(`http://localhost:8000/products/${id}`)
        this.products = this.products.filter(p => p.id !== id)
      } catch (error) {
        this.error = 'Failed to delete product'
        console.error('Error deleting product:', error)
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})
