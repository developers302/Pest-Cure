import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import GatewayPage from './pages/GatewayPage'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import BlogPage from './pages/BlogPage'
import BlogDetailPage from './pages/BlogDetailPage'
import WhyChoosePage from './pages/WhyChoosePage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import SubServiceDetailPage from './pages/SubServiceDetailPage'
import ClientsPage from './pages/ClientsPage'
import CertificatesPage from './pages/CertificatesPage'
import ShopProductsPage from './pages/shop/ShopProductsPage'
import ProductDetailPage from './pages/shop/ProductDetailPage'
import CartPage from './pages/shop/CartPage'
import CheckoutPage from './pages/shop/CheckoutPage'
import PaymentPage from './pages/shop/PaymentPage'
import LoginPage from './pages/shop/LoginPage'
import SignupPage from './pages/shop/SignupPage'
import AccountPage from './pages/shop/AccountPage'
import ReviewsPage from './pages/ReviewsPage'
import FaqsPage from './pages/FaqsPage'
import GalleryPage from './pages/GalleryPage'
import CareersPage from './pages/CareersPage'
import AllServicesPage from './pages/AllServicesPage'
import SpacePage from './pages/SpacePage'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AdminProductForm from './pages/admin/AdminProductForm'
import AdminReviews from './pages/admin/AdminReviews'
import AdminFaqs from './pages/admin/AdminFaqs'
import AdminOrders from './pages/admin/AdminOrders'
import AdminSubmissions from './pages/admin/AdminSubmissions'
import AdminAdmins from './pages/admin/AdminAdmins'
import AdminBlogs from './pages/admin/AdminBlogs'
import AdminBlogForm from './pages/admin/AdminBlogForm'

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
          <Route path="/all-services" element={<AllServicesPage />} />
          <Route path="/services/detail/:id" element={<SubServiceDetailPage />} />
          <Route path="/services/:slug/:subSlug" element={<SubServiceDetailPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/certifications" element={<CertificatesPage />} />
          <Route path="/why-choose/:slug" element={<WhyChoosePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/spaces/:slug" element={<SpacePage />} />

          <Route path="/products" element={<ShopProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/pay/:orderId" element={<PaymentPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="products/new" element={<AdminProductForm />} />
          <Route path="products/:id/edit" element={<AdminProductForm />} />
          <Route path="blogs" element={<AdminBlogs />} />
          <Route path="blogs/new" element={<AdminBlogForm />} />
          <Route path="blogs/:id/edit" element={<AdminBlogForm />} />
          <Route path="reviews" element={<AdminReviews />} />
          <Route path="faqs" element={<AdminFaqs />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="submissions" element={<AdminSubmissions />} />
          <Route path="admins" element={<AdminAdmins />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
