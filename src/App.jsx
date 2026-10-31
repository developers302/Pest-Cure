import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import GatewayPage from './pages/GatewayPage'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ProductsPage from './pages/ProductsPage'
import ContactPage from './pages/ContactPage'
import BlogPage from './pages/BlogPage'
import BlogDetailPage from './pages/BlogDetailPage'
import WhyChoosePage from './pages/WhyChoosePage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import SubServiceDetailPage from './pages/SubServiceDetailPage'
import ClientsPage from './pages/ClientsPage'
import CertificatesPage from './pages/CertificatesPage'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<GatewayPage />} />
        <Route element={<Layout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/detail/:id" element={<SubServiceDetailPage />} />
          <Route path="/services/:slug/:subSlug" element={<SubServiceDetailPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          {/* <Route path="/products" element={<ProductsPage />} /> */}
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/certifications" element={<CertificatesPage />} />
          <Route path="/why-choose/:slug" element={<WhyChoosePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
