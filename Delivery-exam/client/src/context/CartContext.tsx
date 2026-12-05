import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { Product, CartItem } from '../types'

interface CartContextType {
  cart: CartItem[]
  addToCart: (product: Product, quantity?: number, deliveryDays?: string[]) => void
  updateQuantity: (id: number, quantity: number) => void
  updateDeliveryDays: (id: number, days: string[]) => void
  removeFromCart: (id: number) => void
  clearCart: () => void
  total: number
  itemsCount: number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('officeLunchCart')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('officeLunchCart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product: Product, quantity = 1, deliveryDays: string[] = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт']) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity, deliveryDays }
            : item
        )
      }
      return [...prev, { ...product, quantity, deliveryDays }]
    })
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    setCart(prev => prev.map(item => (item.id === id ? { ...item, quantity } : item)))
  }

  const updateDeliveryDays = (id: number, days: string[]) => {
    setCart(prev => prev.map(item => (item.id === id ? { ...item, deliveryDays: days } : item)))
  }

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const clearCart = () => setCart([])

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        updateDeliveryDays,
        removeFromCart,
        clearCart,
        total,
        itemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
