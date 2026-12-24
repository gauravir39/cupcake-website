import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { SAMPLE_PRODUCTS } from '../data/products'
import {
  addCartItem,
  calculateCartTotals,
  removeCartItem,
  sanitizeStoredCart,
  updateCartItemQuantity,
} from '../utils/cartHelpers'

const CartContext = createContext(null)
const STORAGE_KEY = 'tlw_prototype_cart_v1'

function loadStoredCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return sanitizeStoredCart(parsed, SAMPLE_PRODUCTS)
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadStoredCart)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [items])

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key !== STORAGE_KEY) return
      setItems(loadStoredCart())
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const addItem = ({
    product,
    variant,
    isEggless = false,
    cakeMessage = '',
    quantity = 1,
  }) => {
    if (!product || !variant || Number(variant.stock || 0) <= 0) return

    setItems((prev) =>
      addCartItem(prev, {
        product,
        variant,
        isEggless,
        cakeMessage,
        quantity,
      })
    )
    setIsDrawerOpen(true)
  }

  const updateQuantity = (cartKey, nextQuantity) => {
    setItems((prev) => updateCartItemQuantity(prev, cartKey, nextQuantity))
  }

  const removeItem = (cartKey) => {
    setItems((prev) => removeCartItem(prev, cartKey))
  }

  const clearCart = () => {
    setItems([])
  }

  const { totalItems, subtotal } = useMemo(
    () => calculateCartTotals(items),
    [items]
  )

  const value = {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
