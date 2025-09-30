import { defineStore } from 'pinia'
import axios from 'axios'
import { useProductStore, Product } from './products'

export interface CartItem {
  id: number
  product_id: number
  quantity: number
  product: Product
}

export interface Cart {
  items: CartItem[]
  total: number
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    cart: { items: [], total: 0 } as Cart,
    loading: false,
    error: null as string | null,
  }),
  actions: {
    async fetchCart() {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get('http://localhost:8000/cart')
        this.cart = response.data
        localStorage.setItem('cart', JSON.stringify(this.cart))
      } catch (error) {
        this.error = 'Failed to fetch cart'
      } finally {
        this.loading = false
      }
    },
    async addToCart(productId: number, quantity = 1) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post('http://localhost:8000/cart/add', { product_id: productId, quantity })
        this.cart = response.data
        localStorage.setItem('cart', JSON.stringify(this.cart))
      } catch (error: any) {
        this.error = error?.response?.data?.detail || 'Failed to add to cart'
        throw error
      } finally {
        this.loading = false
      }
    },
    async removeFromCart(productId: number, quantity = 1) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post('http://localhost:8000/cart/remove', { product_id: productId, quantity })
        this.cart = response.data
        localStorage.setItem('cart', JSON.stringify(this.cart))
        
        // Update product stock in the product store
        const productStore = useProductStore()
        const product = productStore.products.find(p => p.id === productId)
        if (product) {
          await productStore.updateProduct(productId, {
            stock: product.stock + quantity
          })
        }
      } catch (error: any) {
        this.error = error?.response?.data?.detail || 'Failed to remove from cart'
        throw error
      } finally {
        this.loading = false
      }
    },
    loadCartFromStorage() {
      const cart = localStorage.getItem('cart')
      if (cart) {
        this.cart = JSON.parse(cart)
      }
    }
  }
})
