import { useEffect, useState } from 'react'
import { getProducts, PRODUCTS_UPDATED_EVENT } from '../services/productStore'

export function useProducts({ publishedOnly = false } = {}) {
  const [products, setProducts] = useState(() => getProducts())

  useEffect(() => {
    function refreshProducts() {
      setProducts(getProducts())
    }
    window.addEventListener(PRODUCTS_UPDATED_EVENT, refreshProducts)
    window.addEventListener('storage', refreshProducts)
    return () => {
      window.removeEventListener(PRODUCTS_UPDATED_EVENT, refreshProducts)
      window.removeEventListener('storage', refreshProducts)
    }
  }, [])

  return publishedOnly ? products.filter((product) => product.published) : products
}
