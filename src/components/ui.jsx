import { useState } from 'react'
import { Link } from 'react-router-dom'
import { business, whatsappUrl } from '../data/business'
import { categories } from '../data/products'
import { formatNaira } from '../utils/currency'

export function SectionHeading({ eyebrow, title, description, action, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' is-centered' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <div className="section-heading-main">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {action && <div className="section-heading-action">{action}</div>}
      </div>
    </div>
  )
}

function ArtworkIcon({ category }) {
  const isLaptop = category === 'Laptops' || category === 'iPad'
  const isWatch = category === 'Wearables'
  const isAudio = category === 'Audio'
  const isAccessory = category === 'Accessories'
  if (isLaptop) {
    return <svg viewBox="0 0 180 130" aria-hidden="true"><rect x="38" y="23" width="104" height="72" rx="5" /><path d="M25 101h130l-10 9H35z" /><path d="M78 100h24" /></svg>
  }
  if (isWatch) {
    return <svg viewBox="0 0 180 130" aria-hidden="true"><path d="M73 9h34l7 35H66zM66 86h48l-7 35H73z" /><rect x="56" y="38" width="68" height="54" rx="17" /><circle cx="90" cy="65" r="20" /><path d="M90 49v17l11 8" /></svg>
  }
  if (isAudio || isAccessory) {
    return <svg viewBox="0 0 180 130" aria-hidden="true"><path d="M44 76V62a46 46 0 0 1 92 0v14" /><rect x="35" y="69" width="23" height="35" rx="10" /><rect x="122" y="69" width="23" height="35" rx="10" /><path d="M76 83h28M90 69v29" /></svg>
  }
  return <svg viewBox="0 0 180 130" aria-hidden="true"><rect x="62" y="8" width="56" height="114" rx="13" /><rect x="67" y="15" width="46" height="99" rx="9" /><circle cx="90" cy="108" r="2" /><circle cx="90" cy="18" r="1.5" /></svg>
}

export function ProductArtwork({ product, image = product.image, view = 0 }) {
  if (image) {
    return (
      <div className={`product-artwork has-image artwork-${product.category.toLowerCase().replace(/[^a-z]+/g, '-')} view-${view}`}>
        <img className="product-artwork-image" src={image} alt={product.imageAlt || `${product.name} product view ${view + 1}`} />
      </div>
    )
  }
  return (
    <div className={`product-artwork artwork-${product.category.toLowerCase().replace(/[^a-z]+/g, '-')} view-${view}`} role="img" aria-label={`Illustrative ${product.category} device placeholder`}>
      <ArtworkIcon category={product.category} />
      <span>Illustrative view</span>
    </div>
  )
}

export function ProductGallery({ product }) {
  const images = product.gallery?.length ? product.gallery : product.image ? [product.image] : []
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = images[activeIndex]

  if (!activeImage) {
    return <div className="product-gallery"><div className="gallery-main"><ProductArtwork product={product} /><span className="gallery-note">Product image coming soon</span></div></div>
  }

  return (
    <div className="product-gallery">
      <div className="gallery-main">
        <ProductArtwork product={product} image={activeImage} view={activeIndex} />
        <span className="gallery-note">{images.length > 1 ? `Image ${activeIndex + 1} of ${images.length}` : 'Product image'}</span>
      </div>
      {images.length > 1 && (
        <div className="gallery-thumbs" aria-label="Product gallery">
          {images.map((image, index) => (
            <button type="button" className={`gallery-thumb${activeIndex === index ? ' is-active' : ''}`} key={image} onClick={() => setActiveIndex(index)} aria-pressed={activeIndex === index} aria-label={`Show product image ${index + 1}`}>
              <ProductArtwork product={product} image={image} view={index} />
              <span>View {String(index + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function ProductCard({ product, compact = false }) {
  return (
    <article className={`product-card${compact ? ' is-compact' : ''}`}>
      <Link to={`/product/${product.slug}`} className="product-image-link" aria-label={`View ${product.name}`}>
        <ProductArtwork product={product} />
        <span className="product-category">{product.category}</span>
      </Link>
      <div className="product-card-copy">
        <span className="eyebrow">{product.brand}</span>
        <h3><Link to={`/product/${product.slug}`}>{product.name}</Link></h3>
        {product.condition && <span className="product-condition">{product.condition}</span>}
        <p>{product.description}</p>
        {product.price !== null && product.price !== undefined && <strong className="product-price">{formatNaira(product.price)}</strong>}
        <Link className="text-link" to={`/product/${product.slug}`}>Explore device <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  )
}

export function ProductGrid({ items, compact = false }) {
  return (
    <div className={`product-grid${compact ? ' is-compact' : ''}`}>
      {items.map((product) => <ProductCard key={product.slug} product={product} compact={compact} />)}
    </div>
  )
}

export function ProductFilters({ query, onQueryChange, category, onCategoryChange, brand, onBrandChange, brands, sort, onSortChange }) {
  return (
    <div className="catalogue-controls">
      <label className="search-field">
        <span className="sr-only">Search catalogue</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
        <input type="search" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search devices and categories" />
      </label>
      <label className="select-field">
        <span className="sr-only">Filter by category</span>
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="All categories">All categories</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="select-field">
        <span className="sr-only">Filter by brand</span>
        <select value={brand} onChange={(event) => onBrandChange(event.target.value)}>
          {brands.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="select-field">
        <span className="sr-only">Sort products</span>
        <select value={sort} onChange={(event) => onSortChange(event.target.value)}>
          <option value="featured">Sort: Featured</option>
          <option value="name">Name: A to Z</option>
          <option value="category">Category</option>
        </select>
      </label>
    </div>
  )
}

export function StoreCard({ location }) {
  return (
    <article className="store-card">
      <div className="store-card-top">
        <span className="eyebrow">{location.detail}</span>
        <span className="store-number" aria-hidden="true">⌖</span>
      </div>
      <h3>{location.name}</h3>
      <p>{location.address}</p>
      <span className="store-hours">{business.hours}</span>
      <a className="text-link" href={business.mapsUrl} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a>
    </article>
  )
}

export function WhatsAppAction({ message, children = 'Ask our team on WhatsApp', className = '' }) {
  return <a className={`button button-whatsapp ${className}`} href={whatsappUrl(message)} target="_blank" rel="noreferrer">{children}<span aria-hidden="true">↗</span></a>
}

export function ContactPhoneLinks() {
  return (
    <div className="phone-list">
      {business.phones.map((phone) => <a key={phone.tel} href={`tel:${phone.tel}`}>{phone.display}<span aria-hidden="true">↗</span></a>)}
    </div>
  )
}

export function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null)
  return (
    <div className="faq-list">
      {items.map(([question, answer], index) => {
        const isOpen = openIndex === index
        const panelId = `faq-panel-${index}`
        return (
          <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={question}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenIndex(isOpen ? null : index)}>
                {question}<span aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
            </h3>
            {isOpen && <p id={panelId}>{answer}</p>}
          </article>
        )
      })}
    </div>
  )
}
