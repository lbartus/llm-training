import { defineStore } from 'pinia'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      try {
        const response = await fetch('http://localhost:8000/products/')
        if (!response.ok) throw new Error('Failed to fetch products')
        this.products = await response.json()
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
    
    async createProduct(product) {
      this.loading = true
      this.error = null
      try {
        const response = await fetch('http://localhost:8000/products/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(product)
        })
        if (!response.ok) throw new Error('Failed to create product')
        const newProduct = await response.json()
        this.products.push(newProduct)
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async deleteProduct(id) {
      this.loading = true
      this.error = null
      try {
        const response = await fetch(`http://localhost:8000/products/${id}`, {
          method: 'DELETE'
        })
        if (!response.ok) throw new Error('Failed to delete product')
        this.products = this.products.filter(p => p.id !== id)
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    }
  }
})
