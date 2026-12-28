import { createContext, useContext, useEffect, useState } from 'react'
import { SAMPLE_PRODUCTS } from '../data/products'
import {
  addProductRecord,
  deleteProductRecord,
  normalizeInitialProducts,
  updateProductRecord,
} from '../utils/productCatalogHelpers'

const ProductContext = createContext(null)
const STORAGE_KEY = 'tlw_catalog_products_v1'

function loadStoredProducts() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return normalizeInitialProducts(parsed)
      }
    }
  } catch {
    // Ignore storage errors
  }
  return normalizeInitialProducts(SAMPLE_PRODUCTS)
}

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(loadStoredProducts)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
    } catch {
      // Ignore quota errors (e.g. very large uploaded images)
    }
  }, [products])

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key !== STORAGE_KEY) return
      setProducts(loadStoredProducts())
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const addProduct = (form) => {
    setProducts((prev) => addProductRecord(prev, form))
  }

  const updateProduct = (productId, form) => {
    setProducts((prev) => updateProductRecord(prev, productId, form))
  }

  const deleteProduct = (productId) => {
    setProducts((prev) => deleteProductRecord(prev, productId))
  }

  const value = {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
  }

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  )
}

export function useProducts() {
  const ctx = useContext(ProductContext)
  if (!ctx) {
    throw new Error('useProducts must be used within ProductProvider')
  }
  return ctx
}
