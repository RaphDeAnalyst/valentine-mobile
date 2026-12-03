import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { business, whatsappUrl } from '../data/business'

const primaryLinks = [
  ['Shop', '/shop'],
  ['Trade in', '/trade-in'],
  ['Repairs', '/repairs'],
  ['EasyBuy', '/financing'],
  ['About', '/about'],
  ['Contact', '/contact'],
]

function BrandMark() {
  return (
    <Link className="brand-lockup" to="/" aria-label="Valentine Mobile home">
      <img src={business.assets.logo} alt="" className="brand-logo" />
      <span className="brand-copy">
        <strong>Valentine Mobile</strong>
      </span>
    </Link>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {primaryLinks.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === '/shop'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={`tel:${business.phones[0].tel}`}>
            {business.phones[0].display}
          </a>
          <a className="button button-dark header-cta" href={whatsappUrl('Hello Valentine Mobile, I would like to make an enquiry.')} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <button
            type="button"
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav${menuOpen ? ' is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        {primaryLinks.map(([label, path]) => (
          <NavLink key={path} to={path} onClick={closeMenu} className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}>
            {label}<span aria-hidden="true">↗</span>
          </NavLink>
        ))}
        <div className="mobile-nav-meta">
          <span>New Banex Plaza · Wuse 2, Abuja</span>
          <span>{business.hours}</span>
          <a href={`tel:${business.phones[0].tel}`}>{business.phones[0].display}</a>
          <a className="mobile-whatsapp" href={whatsappUrl('Hello Valentine Mobile, I would like to make an enquiry.')} target="_blank" rel="noreferrer">WhatsApp us ↗</a>
        </div>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <BrandMark />
          <p>Devices, useful advice and in-person service in Abuja.</p>
          <span className="eyebrow footer-hours">{business.hours}</span>
        </div>
        <div className="footer-column">
          <span className="eyebrow">Explore</span>
          <Link to="/shop">Shop devices</Link>
          <Link to="/about">About Valentine Mobile</Link>
          <Link to="/contact">Visit us</Link>
        </div>
        <div className="footer-column">
          <span className="eyebrow">Services</span>
          <Link to="/trade-in">Trade-in &amp; device swap</Link>
          <Link to="/repairs">Repairs &amp; recycling</Link>
          <Link to="/financing">EasyBuy &amp; payment options</Link>
        </div>
        <div className="footer-column footer-contact">
          <span className="eyebrow">Talk to our team</span>
          {business.phones.map((phone) => (
            <a key={phone.tel} href={`tel:${phone.tel}`}>{phone.display}</a>
          ))}
          <a className="footer-whatsapp" href={whatsappUrl('Hello Valentine Mobile, I would like to make an enquiry.')} target="_blank" rel="noreferrer">Message on WhatsApp ↗</a>
        </div>
      </div>
      <div className="footer-locations" aria-label="Store locations">
        {business.locations.map((location) => (
          <div key={location.name}>
            <strong>{location.name}</strong>
            <span>{location.address}</span>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {business.legalName}</span>
        <span>New Banex Plaza · Wuse 2, Abuja, Nigeria</span>
      </div>
    </footer>
  )
}

export function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content"><Outlet /></main>
      <Footer />
    </>
  )
}
