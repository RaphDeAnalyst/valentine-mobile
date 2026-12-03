import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { business, whatsappUrl } from './data/business'
import { categories } from './data/products'
import { useProducts } from './hooks/useProducts'
import { ContactForm, RepairForm, TradeInForm } from './components/EnquiryForms'
import { formatNaira } from './utils/currency'
import {
  ContactPhoneLinks,
  FaqAccordion,
  ProductGallery,
  ProductFilters,
  ProductGrid,
  SectionHeading,
  StoreCard,
  WhatsAppAction,
} from './components/ui'

const tradeSteps = [
  ['01', 'Tell us about your device', 'Share the brand, model and condition of the device you would like to trade.'],
  ['02', 'Bring it in for assessment', 'The team can inspect your device in person at New Banex Plaza.'],
  ['03', 'Discuss your next device', 'Explore options across the brands and product categories available.'],
  ['04', 'Decide how to proceed', 'Discuss a swap or sale with the team. No valuation is shown online.'],
]

function Eyebrow({ children }) {
  return <span className="eyebrow">{children}</span>
}

function CategoryCard({ category, index, linkLabel }) {
  const products = useProducts({ publishedOnly: true })
  const product = products.find((item) => item.category === category)
  return (
    <Link to={`/shop?category=${encodeURIComponent(category)}`} className="category-card">
      <span className="step-number">0{index + 1}</span>
      {product && <div className="category-card-photo"><img src={product.image} alt="" loading="lazy" /></div>}
      <h3>{category}</h3>
      <span className="text-link">{linkLabel} ↗</span>
    </Link>
  )
}

function HomePage() {
  const products = useProducts({ publishedOnly: true })
  const featuredProducts = products.filter((product) => product.featured)
  return (
    <div className="page home-page">
      <section className="home-hero page-container">
        <div className="home-hero-copy">
          <Eyebrow>Independent retailer · New Banex Plaza, Wuse 2</Eyebrow>
          <h1>Your next device starts here.</h1>
          <p>Explore smartphones, tablets, laptops and more from the brands you know. Find your next device with Valentine Mobile in Abuja.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/shop">Explore the catalogue <span aria-hidden="true">→</span></Link>
            <Link className="button button-outline" to="/contact">Visit us</Link>
          </div>
          <div className="hero-notes">
            <span>Multiple brands, one destination</span>
            <span>Buy · sell · swap · repair</span>
            <span>In-person in Abuja</span>
          </div>
        </div>
        <div className="home-hero-visual">
          <img src={business.assets.homeHero} alt="A customer discussing a device with a team member at a technology retailer" fetchPriority="high" />
          <div className="photo-caption"><span className="eyebrow">Valentine Mobile</span><span>New Banex Plaza · Abuja</span></div>
          <span className="hero-image-index">01 / IN STORE</span>
        </div>
      </section>

      <nav className="category-ribbon" aria-label="Product categories">
        {categories.map((category, index) => <Link key={category} to={`/shop?category=${encodeURIComponent(category)}`}><span className="ribbon-index">0{index + 1}</span><span className="ribbon-label">{category}</span><span aria-hidden="true">↗</span></Link>)}
      </nav>

      <section className="section-block page-container">
        <SectionHeading eyebrow="A considered selection" title="The devices you’re looking for." description="Phones, tablets, laptops, wearables, audio and accessories across multiple brands." action={<Link className="text-link" to="/shop">Explore the catalogue <span aria-hidden="true">→</span></Link>} />
        {featuredProducts.length
          ? <ProductGrid items={featuredProducts} />
          : <p className="catalogue-disclaimer">No products are currently featured. <Link className="text-link" to="/shop">Browse the catalogue <span aria-hidden="true">→</span></Link></p>}
        <p className="catalogue-disclaimer">Except for the supplied iPhone price, catalogue prices are illustrative demo estimates, not confirmed store offers. Contact the team to confirm the final price, configuration and availability.</p>
      </section>

      <section className="editorial-band">
        <div className="editorial-layout page-container">
          <div className="editorial-copy">
            <Eyebrow>One destination · Many brands</Eyebrow>
            <h2>Good technology is about finding what fits you.</h2>
            <p>Compare devices across familiar names and categories, with a local team ready to help you explore the options.</p>
            <div className="brand-wordmarks" aria-label="Brands and categories">
              <span>Apple</span><span>Samsung</span><span>Redmi</span><span>More</span>
            </div>
            <Link className="text-link" to="/about">Get to know Valentine Mobile <span aria-hidden="true">→</span></Link>
          </div>
          <div className="editorial-image">
            <img src={business.assets.catalogue} alt="A selection of devices from multiple electronics categories" loading="lazy" />
            <span className="eyebrow">A multi-brand showroom in Abuja</span>
          </div>
        </div>
      </section>

      <section className="section-block page-container trade-preview">
        <SectionHeading eyebrow="Valentine device exchange" title="Upgrade without starting over." description="Thinking about a different device? Start a conversation about selling or swapping yours." />
        <div className="steps-grid">
          {tradeSteps.slice(0, 3).map(([number, title, description]) => <article className="step-card" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}
        </div>
        <div className="strip-cta"><span>Start with a few details about your current device.</span><Link className="button button-dark" to="/trade-in">Explore trade-in <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="repair-preview">
        <div className="repair-preview-inner page-container">
          <div>
            <Eyebrow>Care for the device you have</Eyebrow>
            <h2>Keep your device going.</h2>
            <p>Speak with the team about repairs, diagnostics or responsible electronics and battery recycling.</p>
            <ul className="check-list"><li>Phone and laptop repair enquiries</li><li>Battery and screen concerns</li><li>Device and battery recycling enquiries</li></ul>
            <div className="hero-actions"><Link className="button button-dark" to="/repairs">Explore repair services <span aria-hidden="true">→</span></Link><Link className="button button-outline" to="/contact">Find a location</Link></div>
          </div>
          <div className="repair-photo"><img src={business.assets.repairs} alt="Technician working on an electronic device at a repair bench" loading="lazy" /><span className="eyebrow">Repair enquiries · Wuse 2</span></div>
        </div>
      </section>

      <section className="section-block page-container payment-banner">
        <div><Eyebrow>Payment options</Eyebrow><h2>Ask us about EasyBuy.</h2><p>Talk to the team in store about payment options and what may be available.</p></div>
        <Link className="button button-dark" to="/financing">Explore payment options <span aria-hidden="true">→</span></Link>
      </section>

      <section className="section-block visit-section">
        <div className="page-container">
          <SectionHeading eyebrow="Visit us in Wuse 2" title="Find Valentine Mobile." description="Come by New Banex Plaza to browse, ask a question or speak with our team." action={<Link className="text-link" to="/contact">All contact details <span aria-hidden="true">→</span></Link>} />
          <div className="store-grid store-grid-single"><StoreCard location={business.location} /></div>
        </div>
      </section>
    </div>
  )
}

function ShopPage() {
  const products = useProducts({ publishedOnly: true })
  const params = new URLSearchParams(window.location.search)
  const initialCategory = categories.includes(params.get('category')) ? params.get('category') : 'All categories'
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(initialCategory)
  const [brand, setBrand] = useState('All brands')
  const [sort, setSort] = useState('featured')
  const brands = [...new Set(products.map((product) => product.brand))].sort()
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const result = products.filter((product) => {
      const matchesQuery = !normalizedQuery || `${product.name} ${product.model} ${product.brand} ${product.category}`.toLowerCase().includes(normalizedQuery)
      const matchesCategory = category === 'All categories' || product.category === category
      const matchesBrand = brand === 'All brands' || product.brand === brand || (brand === 'Multi-brand' && product.brand === 'Multi-brand')
      return matchesQuery && matchesCategory && matchesBrand
    })
    if (sort === 'name') return result.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'category') return result.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))
    return result
  }, [products, query, category, brand, sort])

  return (
    <div className="page">
      <section className="page-intro page-container">
        <Eyebrow>New Banex Plaza · Abuja</Eyebrow>
        <h1>Shop devices.</h1>
        <p>Find your next smartphone, tablet, laptop or accessory.</p>
        <div className="intro-aside"><span>Multiple brands</span><span>Explore in person</span></div>
      </section>
      <section className="section-block page-container shop-catalogue">
        <ProductFilters query={query} onQueryChange={setQuery} category={category} onCategoryChange={setCategory} brand={brand} onBrandChange={setBrand} brands={brands} sort={sort} onSortChange={setSort} />
        <div className="catalogue-meta"><span>{filtered.length} {filtered.length === 1 ? 'example' : 'examples'} shown</span><span>Ask about current models and details</span></div>
        {filtered.length ? <ProductGrid items={filtered} /> : <div className="empty-state"><span className="eyebrow">No matching devices</span><h2>Try a different search.</h2><p>Clear a filter or search another brand or category.</p><button className="button button-outline" type="button" onClick={() => { setQuery(''); setCategory('All categories'); setBrand('All brands') }}>Clear filters</button></div>}
        <p className="catalogue-disclaimer">Except for the supplied iPhone price, catalogue prices are illustrative demo estimates, not confirmed store offers. Contact Valentine Mobile to confirm the final price, configuration and availability.</p>
      </section>
      <section className="editorial-band">
        <div className="page-container shop-visit"><div><Eyebrow>Visit us in Abuja</Eyebrow><h2>See devices in person at New Banex Plaza.</h2><p>Our team can help you explore options across brands and categories.</p><Link className="text-link" to="/contact">View our address and contact details <span aria-hidden="true">→</span></Link></div><div className="shop-visit-image"><img src={business.assets.catalogue} alt="A selection of devices from multiple electronics categories" loading="lazy" /></div></div>
      </section>
    </div>
  )
}

function ProductPage() {
  const products = useProducts({ publishedOnly: true })
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug)
  const related = products.filter((item) => item.slug !== slug && (item.category === product?.category || item.brand === product?.brand)).slice(0, 4)
  const [condition, setCondition] = useState('New or sealed')
  const [storage, setStorage] = useState('Not sure')
  const [colour, setColour] = useState('Not sure')
  if (!product) return <div className="page-container not-found"><Eyebrow>Product example</Eyebrow><h1>We can’t find that device.</h1><Link className="button button-dark" to="/shop">Back to the catalogue</Link></div>

  const message = `Hello Valentine Mobile, I would like to ask about the ${product.name}. Condition interest: ${condition}. Storage: ${storage}. Colour: ${colour}.`
  const hasStorageOptions = ['iPhone', 'Samsung', 'Redmi / Xiaomi', 'iPad', 'Laptops'].includes(product.category)

  return (
    <div className="page product-page">
      <div className="breadcrumb page-container"><Link to="/shop">Shop</Link><span>/</span><span>{product.brand}</span><span>/</span><span>{product.name}</span></div>
      <section className="product-detail page-container">
        <ProductGallery product={product} />
        <div className="product-info">
          <Eyebrow>{product.brand} · {product.category}</Eyebrow>
          <h1>{product.name}</h1>
          {product.price !== null && product.price !== undefined && <strong className="product-detail-price">{formatNaira(product.price)}</strong>}
          {product.condition && <p className="product-detail-condition">Condition · {product.condition}</p>}
          <p>{product.description}</p>
          {product.specifications.length > 0 && <ul className="product-specifications">{product.specifications.map((specification) => <li key={specification}>{specification}</li>)}</ul>}
          {product.stockStatus && <p className="product-availability">Availability · {product.stockStatus}</p>}
          <div className="product-info-note"><span className="status-dot" /> Except for the supplied iPhone price, other prices are demo estimates. Confirm the final price, exact configuration and availability with the team.</div>
          <fieldset className="option-group"><legend>Condition of interest</legend><div className="option-row">{['New or sealed', 'Pre-owned'].map((item) => <button key={item} type="button" className={`option-button${condition === item ? ' is-selected' : ''}`} aria-pressed={condition === item} onClick={() => setCondition(item)}>{item}</button>)}</div><span className="field-optional">Options are for your enquiry only; availability is not confirmed.</span></fieldset>
          {hasStorageOptions && <fieldset className="option-group"><legend>Storage of interest</legend><div className="option-row">{['Not sure', '256 GB', '512 GB', '1 TB'].map((item) => <button key={item} type="button" className={`option-button${storage === item ? ' is-selected' : ''}`} aria-pressed={storage === item} onClick={() => setStorage(item)}>{item}</button>)}</div></fieldset>}
          <fieldset className="option-group"><legend>Colour</legend><div className="option-row">{['Not sure', 'Black', 'Silver', 'Other'].map((item) => <button key={item} type="button" className={`option-button${colour === item ? ' is-selected' : ''}`} aria-pressed={colour === item} onClick={() => setColour(item)}>{item}</button>)}</div></fieldset>
          <div className="product-actions"><WhatsAppAction message={message}>Ask about this device</WhatsAppAction><Link className="button button-outline" to="/contact">Contact the store</Link></div>
          <p className="small-note">Contact the team to confirm current availability before visiting.</p>
        </div>
      </section>
      {related.length > 0 && <section className="section-block page-container"><SectionHeading eyebrow="Explore further" title={`More ${product.category.toLowerCase()} and ${product.brand} examples`} description="Explore related categories or ask our team what is currently available." /><ProductGrid items={related} compact /></section>}
    </div>
  )
}

function TradeInPage() {
  return (
    <div className="page">
      <section className="page-intro page-container service-intro">
        <div><Eyebrow>Valentine device exchange · Abuja</Eyebrow><h1>Ready for an upgrade?</h1><p>Start a conversation about selling or swapping your current device at New Banex Plaza.</p></div>
        <div className="intro-aside"><span>In-person assessment</span><span>Multiple brands</span></div>
      </section>
      <section className="editorial-band">
        <div className="page-container trade-editorial">
          <div className="trade-editorial-photo"><img src={business.assets.tradeIn} alt="A multi-brand selection of phones, tablets, laptops and wearables" /><span className="eyebrow">A multi-brand device selection</span></div>
          <div className="trade-editorial-copy"><Eyebrow>Trade-in &amp; device swap</Eyebrow><h2>Make room for what’s next.</h2><p>Bring your device to the store to discuss its condition and possible next steps with the team.</p><a className="button button-dark" href="#trade-form">Start an enquiry <span aria-hidden="true">↓</span></a></div>
        </div>
      </section>
      <section className="section-block page-container"><SectionHeading eyebrow="How it works" title="A straightforward conversation." /><div className="steps-grid">{tradeSteps.map(([number, title, description]) => <article key={number} className="step-card"><span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="section-block form-section" id="trade-form"><div className="page-container form-layout"><div className="form-aside"><Eyebrow>Start online</Eyebrow><h2>Request a conversation.</h2><p>Complete the details and review your message before choosing to continue in WhatsApp.</p><div className="soft-note">An online enquiry is not an offer, valuation or confirmation of a swap. The team can discuss your device in person.</div><WhatsAppAction message="Hello Valentine Mobile, I would like to ask about a device trade-in." className="button-quiet">Ask a general question</WhatsAppAction></div><TradeInForm /></div></section>
      <StoreStrip />
    </div>
  )
}

const repairServices = [
  ['Screen and display', 'Ask about screen and display concerns for phones, tablets or laptops.'],
  ['Battery and charging', 'Discuss battery, charging port or power-related issues with the team.'],
  ['Diagnostics', 'Describe a device issue and ask about diagnostic support.'],
  ['Audio and camera', 'Ask about concerns with your device’s audio or camera.'],
  ['Software support', 'Discuss software or operating-system issues with the team.'],
  ['Electronics recycling', 'Contact the store about electronics and battery recycling.'],
]

function RepairsPage() {
  return (
    <div className="page">
      <section className="page-intro page-container service-intro">
        <div><Eyebrow>Valentine Mobile · Wuse 2</Eyebrow><h1>Keep your device going.</h1><p>Speak with our team about device repairs, diagnostics and responsible electronics recycling.</p><div className="hero-actions"><Link className="button button-dark" to="#repair-form">Start a repair enquiry <span aria-hidden="true">↓</span></Link><WhatsAppAction message="Hello Valentine Mobile, I have a repair enquiry." className="button-outline">Ask on WhatsApp</WhatsAppAction></div></div>
        <div className="service-photo"><img src={business.assets.repairs} alt="Technician working on an electronic device at a repair bench" /><span className="eyebrow">Repair enquiries · Abuja</span></div>
      </section>
      <section className="section-block editorial-band"><div className="page-container"><SectionHeading eyebrow="Workshop services" title="Support for the devices you use." description="The services below describe enquiry topics; ask the team about your specific device." /><div className="service-grid">{repairServices.map(([title, description], index) => <article className="service-card" key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="section-block page-container"><SectionHeading eyebrow="Repair enquiry" title="Tell us what’s going on." description="Share your device and issue details. The form prepares a message for you to review before sending." /><div className="repair-layout"><div className="repair-points"><article><span className="eyebrow">01 · Describe</span><h3>Tell us what happened</h3><p>Include the device model and the issue you are experiencing.</p></article><article><span className="eyebrow">02 · Discuss</span><h3>Speak with the team</h3><p>Ask what support may be appropriate for your device.</p></article><article><span className="eyebrow">03 · Visit</span><h3>Visit the team</h3><p>{business.location.address}</p></article></div><div id="repair-form"><RepairForm /></div></div></section>
      <section className="editorial-band"><div className="page-container recycling-banner"><div><Eyebrow>Responsible electronics</Eyebrow><h2>Ask us about device and battery recycling.</h2><p>Contact Valentine Mobile to discuss recycling electronics and batteries.</p></div><Link className="button button-dark" to="/contact">Contact the store <span aria-hidden="true">→</span></Link></div></section>
      <StoreStrip />
    </div>
  )
}

const financingFaqs = [
  ['What are the payment options?', 'Ask the Valentine Mobile team about EasyBuy and payment options. Terms and availability need to be confirmed directly.'],
  ['What devices or categories are eligible?', 'Eligibility can depend on the device and provider. Please ask the team for current, specific information.'],
  ['What documents or details may be needed?', 'Requirements depend on the provider and option. The team can explain what to bring before you proceed.'],
  ['Can I ask in store?', 'Yes. Visit Valentine Mobile at New Banex Plaza, Wuse 2, Abuja, during the listed opening hours.'],
]

function FinancingPage() {
  return (
    <div className="page">
      <section className="page-intro page-container financing-intro">
        <div><Eyebrow>EasyBuy · Payment options</Eyebrow><h1>Explore ways to pay.</h1><p>Ask our team about EasyBuy and payment options that may be available for your device.</p><div className="hero-actions"><Link className="button button-dark" to="/contact">Speak with the team <span aria-hidden="true">→</span></Link><a className="button button-outline" href={whatsappUrl('Hello Valentine Mobile, I would like to ask about EasyBuy and payment options.')}>Ask on WhatsApp ↗</a></div></div>
        <div className="service-photo"><img src={business.assets.financing} alt="A customer discussing a device with a team member at a technology retailer" /><span className="eyebrow">Ask in store · New Banex Plaza</span></div>
      </section>
      <section className="section-block editorial-band"><div className="page-container"><SectionHeading eyebrow="Start with a conversation" title="Explore. Ask. Decide." description="Speak with the team before making a decision. Specific eligibility and terms must be confirmed directly." /><div className="steps-grid">{[['01', 'Choose a device', 'Browse device examples and discuss what you are looking for.'], ['02', 'Ask about options', 'Speak with Valentine Mobile about EasyBuy and payment options.'], ['03', 'Confirm details', 'Confirm current terms and eligibility directly with the relevant provider.']].map(([number, title, description]) => <article className="step-card" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="section-block page-container financing-categories"><SectionHeading eyebrow="Across the catalogue" title="Ask about different categories." /><div className="category-cards">{categories.slice(0, 6).map((category, index) => <CategoryCard category={category} index={index} linkLabel="Explore devices" key={category} />)}</div></section>
      <section className="section-block faq-section"><div className="page-container faq-layout"><div><Eyebrow>Clear information</Eyebrow><h2>Frequently asked questions.</h2><p>Payment terms, providers and eligibility are not specified here. Confirm details directly with the team.</p></div><FaqAccordion items={financingFaqs} /></div></section>
      <section className="section-block page-container payment-contact"><div><Eyebrow>In-store conversation</Eyebrow><h2>Ask us about EasyBuy.</h2><p>Visit New Banex Plaza or contact the team to discuss payment options.</p></div><div className="payment-contact-actions"><ContactPhoneLinks /><WhatsAppAction message="Hello Valentine Mobile, I would like to ask about EasyBuy and payment options." /></div></section>
      <StoreStrip />
    </div>
  )
}

function AboutPage() {
  return (
    <div className="page">
      <section className="page-intro page-container about-intro">
        <div><Eyebrow>Valentine Mobile · Abuja</Eyebrow><h1>Technology that fits your life.</h1><p>Valentine Mobile is an independent multi-brand electronics retailer in Abuja, helping people explore devices and services in person.</p><div className="hero-actions"><Link className="button button-dark" to="/shop">Explore the catalogue <span aria-hidden="true">→</span></Link><Link className="button button-outline" to="/contact">Visit us</Link></div></div>
        <div className="about-image"><img src={business.assets.about} alt="A selection of phones, a laptop, tablet, watch and earbuds" /><span className="eyebrow">A local, multi-brand destination</span></div>
      </section>
      <section className="section-block editorial-band"><div className="page-container"><SectionHeading eyebrow="A broader selection" title="Many brands. More ways to find your fit." description="Explore smartphones, tablets, laptops, wearables, audio and accessories across multiple familiar brands." /><div className="brand-wordmarks about-brands"><span>Apple</span><span>Samsung</span><span>Redmi</span><span>And more</span></div><div className="category-cards">{categories.slice(0, 6).map((category, index) => <CategoryCard category={category} index={index} linkLabel="Browse examples" key={category} />)}</div></div></section>
      <section className="section-block page-container"><SectionHeading eyebrow="Our approach" title="Useful service, without the noise." /><div className="values-grid">{[['Choice across brands', 'Explore different brands and device categories in one place.'], ['Buy, sell and swap', 'Ask the team about buying, selling or swapping a device.'], ['Support beyond the sale', 'Discuss device repairs, diagnostics and recycling.'], ['A physical Abuja presence', 'Visit Valentine Mobile at New Banex Plaza, Wuse 2.']].map(([title, description], index) => <article className="value-card" key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="editorial-band"><div className="page-container about-location"><div><Eyebrow>New Banex Plaza · Wuse 2</Eyebrow><h2>Come by and meet the team.</h2><p>Visit us at {business.location.address} We’re open Monday to Saturday, 8:00 AM–8:00 PM.</p><Link className="button button-dark" to="/contact">Address and contact <span aria-hidden="true">→</span></Link></div><div className="about-location-image"><img src={business.assets.storePhoto} alt="Store display at Valentine Mobile" loading="lazy" /></div></div></section>
    </div>
  )
}

function ContactPage() {
  return (
    <div className="page">
      <section className="page-intro page-container contact-intro"><div><Eyebrow>Visit Valentine Mobile · Abuja</Eyebrow><h1>Come say hello.</h1><p>Find us at {business.location.address} Get in touch before your visit.</p></div><div className="hours-card"><span className="eyebrow">Opening hours</span><strong>Monday–Saturday</strong><span>8:00 AM–8:00 PM</span></div></section>
      <section className="section-block page-container"><SectionHeading eyebrow="In person · New Banex Plaza" title="Find the right location." description="Valentine Mobile is located at New Banex Plaza, Wuse 2." /><div className="store-grid store-grid-large">{business.locations.map((location) => <StoreCard key={location.name} location={location} />)}</div><a className="map-panel" href={business.mapsUrl} target="_blank" rel="noreferrer"><img src={business.assets.storePhoto} alt="Valentine Mobile location in New Banex Plaza, Abuja" loading="lazy" /><span className="map-overlay"><span className="eyebrow">New Banex Plaza</span><strong>Wuse 2, Abuja</strong><span>Open directions ↗</span></span></a></section>
      <section className="section-block editorial-band"><div className="page-container contact-layout"><ContactForm /><aside className="contact-aside"><div className="contact-aside-card"><Eyebrow>Direct contact</Eyebrow><h2>Speak with our team.</h2><ContactPhoneLinks /><WhatsAppAction message="Hello Valentine Mobile, I would like to make an enquiry." /></div><div className="contact-aside-card"><Eyebrow>Visit us</Eyebrow><p>{business.location.address}</p><span className="store-hours">{business.hours}</span><a className="text-link" href={business.mapsUrl} target="_blank" rel="noreferrer">Get directions ↗</a></div></aside></div></section>
    </div>
  )
}

function StoreStrip() {
  return (
    <section className="section-block page-container store-strip">
      <div><Eyebrow>Our address · Abuja</Eyebrow><h2>Visit us at Shop VSG 7.</h2><p>{business.location.address} · {business.hours}</p></div>
      <div className="store-strip-actions"><a className="button button-outline" href={business.mapsUrl} target="_blank" rel="noreferrer">Get directions ↗</a><Link className="button button-dark" to="/contact">Contact us <span aria-hidden="true">→</span></Link></div>
    </section>
  )
}

export { AboutPage, ContactPage, FinancingPage, HomePage, ProductPage, RepairsPage, ShopPage, TradeInPage }
