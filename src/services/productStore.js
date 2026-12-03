import { categories, seedProducts } from '../data/products'

export const PRODUCT_STORAGE_KEY = 'valentine-mobile-demo-products-v1'
export const PRODUCTS_UPDATED_EVENT = 'valentine-mobile-products-updated'
const PRODUCT_DATA_VERSION = 3

export const productConditions = ['Brand New', 'UK Used', 'Used']
export const stockStatuses = ['Available', 'Low Stock', 'Out of Stock', 'On Request']

// DEMO STORAGE: product data lives in this browser, is removed when browser storage is cleared, and is not suitable for production.
function getStorage() {
  if (typeof window === 'undefined') {
    throw new Error('Product storage is only available in a browser.')
  }

  try {
    return window.localStorage
  } catch {
    throw new Error('Browser storage is unavailable. Check your browser privacy settings.')
  }
}

function getSeedProducts() {
  const timestamp = new Date().toISOString()
  return seedProducts.map((product, index) => {
    const images = product.gallery?.length ? product.gallery : product.image ? [product.image] : []
    return {
      ...product,
      model: product.model || product.name,
      price: product.price ?? null,
      condition: product.condition || '',
      specifications: product.specifications || [],
      images,
      stockStatus: product.stockStatus || '',
      featured: product.featured ?? index < 6,
      published: product.published ?? true,
      seedVersion: PRODUCT_DATA_VERSION,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
  })
}

function withLegacyImageFields(product) {
  const images = Array.isArray(product.images)
    ? product.images
    : Array.isArray(product.gallery)
      ? product.gallery
      : product.image
        ? [product.image]
        : []

  return {
    ...product,
    images,
    image: images[0] || '',
    gallery: images,
    specifications: Array.isArray(product.specifications) ? product.specifications : [],
  }
}

function notifyProductsChanged() {
  window.dispatchEvent(new Event(PRODUCTS_UPDATED_EVENT))
}

function updateSeededProductDetails(products) {
  const seedsById = new Map(seedProducts.map((product) => [product.id, product]))
  let changed = false

  const updatedProducts = products.map((product) => {
    const seed = seedsById.get(product.id)
    if (!seed || product.seedVersion === PRODUCT_DATA_VERSION) return product

    changed = true
    return withLegacyImageFields({
      ...product,
      name: seed.name,
      model: seed.model || seed.name,
      brand: seed.brand,
      category: seed.category,
      description: seed.description,
      price: seed.price ?? null,
      condition: seed.condition || '',
      specifications: seed.specifications || [],
      stockStatus: seed.stockStatus || '',
      featured: seed.featured ?? false,
      published: seed.published ?? true,
      seedVersion: PRODUCT_DATA_VERSION,
      updatedAt: new Date().toISOString(),
    })
  })

  return { products: updatedProducts, changed }
}

function persistProducts(products) {
  try {
    getStorage().setItem(PRODUCT_STORAGE_KEY, JSON.stringify(products))
  } catch (error) {
    if (error?.name === 'QuotaExceededError' || error?.code === 22 || error?.code === 1014) {
      throw new Error('Browser storage is full. Remove large product images or reset the demo data.', { cause: error })
    }
    if (error instanceof Error && error.message.startsWith('Browser storage is unavailable')) {
      throw error
    }
    throw new Error('Could not save product data to this browser. Check browser storage availability.', { cause: error })
  }
  notifyProductsChanged()
}

export function getProducts() {
  const storage = getStorage()
  let stored
  try {
    stored = storage.getItem(PRODUCT_STORAGE_KEY)
  } catch {
    throw new Error('Could not read product data from this browser. Check browser storage availability.')
  }

  if (stored === null) {
    const initialProducts = getSeedProducts()
    persistProducts(initialProducts)
    return initialProducts.map(withLegacyImageFields)
  }

  let products
  try {
    products = JSON.parse(stored)
  } catch {
    throw new Error('Saved demo product data could not be read. Use Reset Demo Data to restore it.')
  }
  if (!Array.isArray(products)) {
    throw new Error('Saved demo product data is invalid. Use Reset Demo Data to restore it.')
  }

  const { products: updatedProducts, changed } = updateSeededProductDetails(products)
  if (changed) persistProducts(updatedProducts)
  return updatedProducts.map(withLegacyImageFields)
}

export function getProduct(id) {
  return getProducts().find((product) => product.id === id || product.slug === id) || null
}

function validateProduct(product, products, existingId = '') {
  const name = product.name?.trim()
  const brand = product.brand?.trim()
  const model = product.model?.trim()
  if (!name) throw new Error('Please enter a product name.')
  if (!brand) throw new Error('Please enter a brand.')
  if (!categories.includes(product.category)) throw new Error('Please choose a valid product category.')
  if (!model) throw new Error('Please enter the product model.')
  if (product.condition && !productConditions.includes(product.condition)) throw new Error('Please choose a valid condition.')
  if (product.stockStatus && !stockStatuses.includes(product.stockStatus)) throw new Error('Please choose a valid stock status.')

  const duplicate = products.find((item) =>
    item.id !== existingId &&
    item.brand.trim().toLowerCase() === brand.toLowerCase() &&
    item.model.trim().toLowerCase() === model.toLowerCase())
  if (duplicate) throw new Error('A product with this brand and model already exists.')

  const price = product.price === '' || product.price === null || product.price === undefined
    ? null
    : Number(product.price)
  if (price !== null && (!Number.isSafeInteger(price) || price <= 0)) {
    throw new Error('Enter a valid whole-number price greater than zero, or leave it blank.')
  }

  return {
    ...product,
    name,
    brand,
    model,
    price,
    description: product.description?.trim() || '',
    specifications: Array.isArray(product.specifications)
      ? product.specifications.map((item) => String(item).trim()).filter(Boolean)
      : String(product.specifications || '').split('\n').map((item) => item.trim()).filter(Boolean),
    images: Array.isArray(product.images) ? product.images.filter(Boolean) : [],
    imageAlt: product.imageAlt || `${name} product image`,
  }
}

function slugify(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'product'
}

function createId() {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `product-${Date.now()}`
}

export function createProduct(product) {
  const products = getProducts()
  const validated = validateProduct(product, products)
  const id = createId()
  const baseSlug = slugify(validated.model || validated.name)
  let slug = baseSlug
  let suffix = 2
  while (products.some((item) => item.slug === slug)) {
    slug = `${baseSlug}-${suffix}`
    suffix += 1
  }
  const timestamp = new Date().toISOString()
  const created = withLegacyImageFields({
    ...validated,
    id,
    slug,
    createdAt: timestamp,
    updatedAt: timestamp,
  })

  persistProducts([...products, created])
  return created
}

export function updateProduct(id, changes) {
  const products = getProducts()
  const current = products.find((product) => product.id === id)
  if (!current) throw new Error('This product no longer exists.')
  const validated = validateProduct({ ...current, ...changes }, products, id)
  const updated = withLegacyImageFields({
    ...current,
    ...validated,
    id: current.id,
    slug: current.slug,
    createdAt: current.createdAt,
    updatedAt: new Date().toISOString(),
  })
  persistProducts(products.map((product) => product.id === id ? updated : product))
  return updated
}

export function deleteProduct(id) {
  const products = getProducts()
  if (!products.some((product) => product.id === id)) throw new Error('This product no longer exists.')
  persistProducts(products.filter((product) => product.id !== id))
}

function setProductPublished(id, published) {
  const products = getProducts()
  const current = products.find((product) => product.id === id)
  if (!current) throw new Error('This product no longer exists.')
  const updated = { ...current, published, updatedAt: new Date().toISOString() }
  persistProducts(products.map((product) => product.id === id ? updated : product))
  return updated
}

export function publishProduct(id) {
  return setProductPublished(id, true)
}

export function unpublishProduct(id) {
  return setProductPublished(id, false)
}

export function resetDemoData() {
  const products = getSeedProducts()
  persistProducts(products)
  return products.map(withLegacyImageFields)
}
