import { useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom'
import { business } from '../data/business'
import { categories } from '../data/products'
import { useProducts } from '../hooks/useProducts'
import {
  createProduct,
  deleteProduct,
  productConditions,
  publishProduct,
  resetDemoData,
  stockStatuses,
  unpublishProduct,
  updateProduct,
} from '../services/productStore'
import { formatNaira } from '../utils/currency'
import { compressProductImage } from './imageProcessing'
import './admin.css'

const adminLinks = [
  ['Overview', '/admin'],
  ['Products', '/admin/products'],
]

function AdminBrand() {
  return (
    <Link className="admin-brand" to="/admin" aria-label="Valentine Mobile admin overview">
      <img src={business.assets.logo} alt="" />
      <span><strong>Valentine Mobile</strong><small>Store admin</small></span>
    </Link>
  )
}

export function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <AdminBrand />
        <span className="admin-demo-label">DEMO MODE</span>
        <div className="admin-top-actions">
          <button className="admin-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="admin-navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? 'Close menu' : 'Menu'}
          </button>
        </div>
      </header>
      <aside id="admin-navigation" className={`admin-sidebar${menuOpen ? ' is-open' : ''}`}>
        <span className="eyebrow">Manage store</span>
        <nav aria-label="Admin navigation">
          {adminLinks.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === '/admin'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `admin-nav-link${isActive ? ' is-active' : ''}`}>
              {label}<span aria-hidden="true">↗</span>
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-foot">
          <span>{business.location.address}</span>
          <Link to="/" target="_blank" rel="noreferrer">View public website ↗</Link>
        </div>
      </aside>
      <main className="admin-main">
        <div className="admin-storage-notice">
          <strong>DEMO STORAGE</strong>
          <span>Product data is stored in this browser only. Clearing browser storage removes your demo changes. Not suitable for production.</span>
        </div>
        <Outlet />
      </main>
    </div>
  )
}

function AdminPageHeading({ eyebrow = 'Store admin', title, description, action }) {
  return (
    <div className="admin-page-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  )
}

const statDefinitions = [
  ['Total products', (products) => products.length],
  ['Published', (products) => products.filter((product) => product.published).length],
  ['Drafts', (products) => products.filter((product) => !product.published).length],
  ['Featured', (products) => products.filter((product) => product.featured).length],
  ['Out of stock', (products) => products.filter((product) => product.stockStatus === 'Out of Stock').length],
]

export function AdminDashboard() {
  const products = useProducts()
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  function handleReset() {
    if (!window.confirm('Reset all products to the original sample data? Your browser-only changes will be removed.')) return
    setNotice('')
    setError('')
    try {
      resetDemoData()
      setNotice('Demo products reset to the original sample data.')
    } catch (resetError) {
      setError(resetError.message || 'Could not reset demo products.')
    }
  }

  return (
    <div className="admin-page">
      <AdminPageHeading
        title="Overview"
        description="A quick view of the products in this browser-based demo."
        action={<Link className="button button-dark" to="/admin/products/new">Add product <span aria-hidden="true">+</span></Link>}
      />
      {notice && <p className="admin-feedback" role="status">{notice}</p>}
      {error && <p className="admin-error" role="alert">{error}</p>}
      <section className="admin-stats" aria-label="Product totals">
        {statDefinitions.map(([label, count]) => (
          <article className="admin-stat" key={label}>
            <span>{label}</span>
            <strong>{count(products)}</strong>
          </article>
        ))}
      </section>
      <section className="admin-quick-actions">
        <div>
          <span className="eyebrow">Product catalogue</span>
          <h2>What would you like to do?</h2>
        </div>
        <div className="admin-action-links">
          <Link className="button button-dark" to="/admin/products/new">Add product <span aria-hidden="true">→</span></Link>
          <Link className="button button-outline" to="/admin/products">Manage products <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="admin-reset-panel">
        <div>
          <span className="eyebrow">Developer / demo utility</span>
          <h2>Restore the sample catalogue</h2>
          <p>Replaces all browser demo products, including uploaded images, with the original sample products.</p>
        </div>
        <button className="button button-outline" type="button" onClick={handleReset}>Reset demo data</button>
      </section>
    </div>
  )
}

function ProductThumbnail({ product }) {
  const image = product.images?.[0]
  return image
    ? <img className="admin-product-thumb" src={image} alt="" />
    : <span className="admin-product-thumb admin-product-placeholder" aria-hidden="true">{product.name.slice(0, 1).toUpperCase()}</span>
}

export function AdminProductList() {
  const products = useProducts()
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [brand, setBrand] = useState('All brands')
  const [category, setCategory] = useState('All categories')
  const [status, setStatus] = useState('All statuses')
  const [notice, setNotice] = useState(location.state?.notice || '')
  const [error, setError] = useState('')
  const brands = useMemo(() => [...new Set(products.map((product) => product.brand))].sort(), [products])
  const filtered = products.filter((product) => {
    const searchText = `${product.name} ${product.brand} ${product.model} ${product.category}`.toLowerCase()
    return (!query.trim() || searchText.includes(query.trim().toLowerCase())) &&
      (brand === 'All brands' || product.brand === brand) &&
      (category === 'All categories' || product.category === category) &&
      (status === 'All statuses' || product.published === (status === 'Published'))
  })

  function togglePublished(product) {
    setError('')
    setNotice('')
    try {
      if (product.published) {
        unpublishProduct(product.id)
        setNotice(`${product.name} unpublished.`)
      } else {
        publishProduct(product.id)
        setNotice(`${product.name} published.`)
      }
    } catch (toggleError) {
      setError(toggleError.message || 'Could not update product status.')
    }
  }

  function removeProduct(product) {
    if (!window.confirm(`Delete “${product.name}” from the demo catalogue?`)) return
    setError('')
    setNotice('')
    try {
      deleteProduct(product.id)
      setNotice(`${product.name} deleted.`)
    } catch (deleteError) {
      setError(deleteError.message || 'Could not delete this product.')
    }
  }

  return (
    <div className="admin-page">
      <AdminPageHeading
        title="Products"
        description={`${products.length} products in your browser demo.`}
        action={<Link className="button button-dark" to="/admin/products/new">Add product <span aria-hidden="true">+</span></Link>}
      />
      {notice && <p className="admin-feedback" role="status">{notice}</p>}
      {error && <p className="admin-error" role="alert">{error}</p>}
      <section className="admin-filters" aria-label="Filter products">
        <label className="admin-field admin-search-field">Search
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, model or brand" />
        </label>
        <label className="admin-field">Brand
          <select value={brand} onChange={(event) => setBrand(event.target.value)}>
            <option>All brands</option>
            {brands.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="admin-field">Category
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All categories</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="admin-field">Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>All statuses</option>
            <option>Published</option>
            <option>Draft</option>
          </select>
        </label>
      </section>
      <div className="admin-products-list" aria-label="Product list">
        <div className="admin-product-list-head" aria-hidden="true">
          <span>Product</span><span>Category</span><span>Price</span><span>Condition</span><span>Availability</span><span>Storefront</span><span>Featured</span><span>Actions</span>
        </div>
        {filtered.map((product) => (
          <article className="admin-product-row" key={product.id}>
            <div className="admin-product-name">
              <ProductThumbnail product={product} />
              <div><strong>{product.name}</strong><span>{product.brand} · {product.model}</span></div>
            </div>
            <span className="admin-mobile-label" data-label="Category">{product.category}</span>
            <span className="admin-mobile-label" data-label="Price">{product.price ? formatNaira(product.price) : 'Not set'}</span>
            <span className="admin-mobile-label" data-label="Condition">{product.condition || 'Not set'}</span>
            <span className="admin-mobile-label" data-label="Availability">{product.stockStatus || 'Not set'}</span>
            <span className={`admin-status${product.published ? ' is-published' : ''}`} data-label="Storefront">{product.published ? 'Published' : 'Draft'}</span>
            <span className="admin-mobile-label" data-label="Featured">{product.featured ? 'Yes' : 'No'}</span>
            <div className="admin-row-actions">
              <Link to={`/admin/products/${product.id}/edit`}>Edit</Link>
              <button type="button" onClick={() => togglePublished(product)}>{product.published ? 'Unpublish' : 'Publish'}</button>
              <button className="admin-delete-action" type="button" onClick={() => removeProduct(product)}>Delete</button>
            </div>
          </article>
        ))}
        {filtered.length === 0 && <div className="admin-empty-state"><h2>No matching products</h2><p>Change your search or filters to see products.</p></div>}
      </div>
    </div>
  )
}

const emptyProduct = {
  name: '',
  brand: '',
  category: '',
  model: '',
  price: '',
  condition: '',
  description: '',
  specifications: '',
  images: [],
  stockStatus: '',
  featured: false,
  published: false,
}

function createFormValues(product) {
  if (!product) return { ...emptyProduct }
  return {
    ...product,
    price: product.price ?? '',
    specifications: product.specifications.join('\n'),
    images: product.images || [],
  }
}

function AdminProductFormRoute() {
  const { id } = useParams()
  return <ProductForm key={id || 'new-product'} id={id} />
}

function ProductForm({ id }) {
  const products = useProducts()
  const product = id ? products.find((item) => item.id === id) : null
  const [form, setForm] = useState(() => createFormValues(product))
  const [error, setError] = useState('')
  const [processingImage, setProcessingImage] = useState(false)
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()
  const editing = Boolean(id)

  if (editing && !product) {
    return (
      <div className="admin-page">
        <AdminPageHeading title="Product not found" description="This product may have been deleted or the link may be incorrect." />
        <Link className="button button-outline" to="/admin/products">Back to products</Link>
      </div>
    )
  }

  function changeField(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  async function selectImage(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setError('')
    setProcessingImage(true)
    try {
      const image = await compressProductImage(file)
      setForm((current) => ({ ...current, images: [image] }))
    } catch (imageError) {
      setError(imageError.message || 'Could not process this image.')
    } finally {
      setProcessingImage(false)
      event.target.value = ''
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    const payload = {
      ...form,
      price: form.price === '' ? null : form.price,
      specifications: form.specifications.split('\n').map((item) => item.trim()).filter(Boolean),
      imageAlt: !editing || form.images[0] !== product.images[0]
        ? `${form.name.trim()} product image`
        : product.imageAlt,
    }
    try {
      if (editing) {
        updateProduct(id, payload)
        navigate('/admin/products', { state: { notice: 'Product updated successfully.' } })
      } else {
        const created = createProduct(payload)
        navigate('/admin/products', { state: { notice: `Product ${created.published ? 'published' : 'saved as a draft'} successfully.` } })
      }
    } catch (saveError) {
      setError(saveError.message || 'Could not save this product.')
      setSaving(false)
    }
  }

  return (
    <div className="admin-page">
      <AdminPageHeading
        eyebrow={editing ? 'Edit product' : 'New product'}
        title={editing ? `Edit ${product.name}` : 'Add a product'}
        description="Product details are stored in this browser and update the public catalogue when published."
        action={<Link className="button button-outline" to="/admin/products">Back to products</Link>}
      />
      <form className="admin-product-form admin-form" onSubmit={handleSubmit}>
        <section className="admin-form-section">
          <div className="admin-form-section-heading"><h2>Product details</h2><p>Only enter product information that you can confirm.</p></div>
          <div className="admin-form-grid">
            <label className="admin-field">Product name
              <input name="name" value={form.name} onChange={changeField} required maxLength={100} placeholder="e.g. Galaxy S24 Ultra" />
            </label>
            <label className="admin-field">Brand
              <input name="brand" value={form.brand} onChange={changeField} required maxLength={60} list="admin-brand-options" placeholder="e.g. Samsung" />
              <datalist id="admin-brand-options">{['Apple', 'Samsung', 'Redmi', 'Xiaomi', 'Dell', 'Sony', 'Multi-brand'].map((brand) => <option key={brand} value={brand} />)}</datalist>
            </label>
            <label className="admin-field">Category
              <select name="category" value={form.category} onChange={changeField} required>
                <option value="">Select category</option>
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <label className="admin-field">Model
              <input name="model" value={form.model} onChange={changeField} required maxLength={100} placeholder="Model or model number" />
            </label>
            <label className="admin-field">Price in Naira <span>(optional)</span>
              <div className="admin-price-input"><span aria-hidden="true">₦</span><input name="price" type="number" min="1" step="1" value={form.price} onChange={changeField} placeholder="e.g. 1250000" /></div>
            </label>
            <label className="admin-field">Condition
              <select name="condition" value={form.condition} onChange={changeField}>
                <option value="">Not specified</option>
                {productConditions.map((condition) => <option key={condition}>{condition}</option>)}
              </select>
            </label>
            <label className="admin-field">Stock status
              <select name="stockStatus" value={form.stockStatus} onChange={changeField}>
                <option value="">Not specified</option>
                {stockStatuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
          </div>
          <label className="admin-field">Description
            <textarea name="description" rows="4" value={form.description} onChange={changeField} required maxLength={1200} placeholder="A clear description of this product." />
          </label>
          <label className="admin-field">Specifications <span>(one per line, optional)</span>
            <textarea name="specifications" rows="4" value={form.specifications} onChange={changeField} placeholder={'Display size\nStorage\nConnectivity'} />
          </label>
        </section>

        <section className="admin-form-section">
          <div className="admin-form-section-heading"><h2>Product image</h2><p>One primary image is stored with this product in browser storage.</p></div>
          <div className="admin-image-editor">
            {form.images[0]
              ? <img src={form.images[0]} alt={`Preview of ${form.name || 'product'}`} />
              : <div className="admin-image-empty">Image preview</div>}
            <div className="admin-image-actions">
              <label className="button button-outline admin-upload-button">
                {processingImage ? 'Processing image…' : form.images[0] ? 'Choose another image' : 'Choose image'}
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={selectImage} disabled={processingImage} />
              </label>
              {form.images[0] && <button className="admin-text-button" type="button" onClick={() => setForm((current) => ({ ...current, images: [] }))}>Remove image</button>}
              <small>JPG, PNG or WebP. Images are resized and compressed before saving.</small>
            </div>
          </div>
        </section>

        <section className="admin-form-section admin-publish-options">
          <label className="admin-check-field"><input name="featured" type="checkbox" checked={form.featured} onChange={changeField} /><span><strong>Featured product</strong><small>Show this product in the homepage featured section when published.</small></span></label>
          <label className="admin-check-field"><input name="published" type="checkbox" checked={form.published} onChange={changeField} /><span><strong>Published</strong><small>Published products appear in the public shop and can be opened by customers.</small></span></label>
        </section>

        {error && <p className="admin-error" role="alert">{error}</p>}
        <div className="admin-form-actions">
          <button className="button button-dark" type="submit" disabled={saving || processingImage}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Save product'} <span aria-hidden="true">→</span></button>
          <Link className="button button-outline" to="/admin/products">Cancel</Link>
          <span>Unpublished products remain in admin as drafts.</span>
        </div>
      </form>
    </div>
  )
}

export const AdminProductForm = AdminProductFormRoute
