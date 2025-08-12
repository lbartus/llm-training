import { defineStore } from 'pinia'

interface Product {
  id?: number;
  name: string;
  price: number;
  stock: number;
  description?: string;
}

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [] as Product[],
    loading: false,
    error: null as string | null
  }),
  
  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      try {
        const response = await fetch('http://localhost:8000/products/')
        if (!response.ok) {
          const errorData = await response.json().catch(() => null)
          throw new Error(errorData?.detail || 'Failed to fetch products')
        }
        this.products = await response.json()
      } catch (err: any) {
        this.error = err.message || 'Network error occurred'
      } finally {
        this.loading = false
      }
    },
    
    async createProduct(product: Product) {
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
      } catch (err: any) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async deleteProduct(id: number) {
      this.loading = true
      this.error = null
      try {
        const response = await fetch(`http://localhost:8000/products/${id}`, {
          method: 'DELETE'
        })
        if (!response.ok) throw new Error('Failed to delete product')
        this.products = this.products.filter(p => p.id !== id)
      } catch (err: any) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    }
  }
})
