import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { SiteLayout } from './components/SiteLayout'
import {
  AdminDashboard,
  AdminLayout,
  AdminProductForm,
  AdminProductList,
} from './admin/AdminPages'
import {
  AboutPage,
  ContactPage,
  FinancingPage,
  HomePage,
  ProductPage,
  RepairsPage,
  ShopPage,
  TradeInPage,
} from './pages'
import './App.css'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    const routeMeta = {
      '/': ['Valentine Mobile | Multi-brand devices in Abuja', 'Explore smartphones, tablets, laptops and electronics across multiple brands at Valentine Mobile in Abuja.'],
      '/shop': ['Shop Devices | Valentine Mobile Abuja', 'Browse product examples and enquire about phones, tablets, laptops, wearables, audio and accessories in Abuja.'],
      '/trade-in': ['Trade-in and Device Swap | Valentine Mobile Abuja', 'Start a conversation about selling or swapping your current device at Valentine Mobile in New Banex Plaza.'],
      '/repairs': ['Device Repairs and Enquiries | Valentine Mobile Abuja', 'Ask about screen, battery, diagnostics and electronics recycling at Valentine Mobile in Abuja.'],
      '/financing': ['EasyBuy and Payment Options | Valentine Mobile Abuja', 'Ask Valentine Mobile about EasyBuy and payment options in store at New Banex Plaza.'],
      '/about': ['About Valentine Mobile | Abuja Electronics Retailer', 'Learn about Valentine Mobile, an independent multi-brand electronics retailer in Abuja.'],
      '/contact': ['Visit Valentine Mobile | Abuja Showroom and Contact', 'Find Valentine Mobile locations, phone numbers, opening hours and directions in New Banex Plaza, Abuja.'],
    }
    const isAdminRoute = pathname.startsWith('/admin')
    const [title, description] = isAdminRoute
      ? ['Store Admin | Valentine Mobile Demo', 'Demonstration product management stored in this browser.']
      : pathname.startsWith('/product/')
        ? [`Device Enquiry | Valentine Mobile Abuja`, 'View a product example and enquire with Valentine Mobile in Abuja.']
        : (routeMeta[pathname] || routeMeta['/'])

    document.title = title
    let descriptionTag = document.querySelector('meta[name="description"]')
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta')
      descriptionTag.setAttribute('name', 'description')
      document.head.appendChild(descriptionTag)
    }
    descriptionTag.setAttribute('content', description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `${window.location.origin}${pathname}`)

    let robotsTag = document.querySelector('meta[name="robots"]')
    if (isAdminRoute) {
      if (!robotsTag) {
        robotsTag = document.createElement('meta')
        robotsTag.setAttribute('name', 'robots')
        document.head.appendChild(robotsTag)
      }
      robotsTag.setAttribute('content', 'noindex, nofollow')
    } else {
      robotsTag?.remove()
    }
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/admin/login" element={<Navigate to="/admin" replace />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProductList />} />
          <Route path="products/new" element={<AdminProductForm />} />
          <Route path="products/:id/edit" element={<AdminProductForm />} />
        </Route>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/trade-in" element={<TradeInPage />} />
          <Route path="/repairs" element={<RepairsPage />} />
          <Route path="/financing" element={<FinancingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
