import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import AdminLayout from './components/admin/AdminLayout'
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute'
import AnnouncementBar from './components/AnnouncementBar'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import MinimalAmbience from './components/MinimalAmbience'
import Navbar from './components/Navbar'
import SplashIntro from './components/SplashIntro'
import { AdminAuthProvider } from './context/AdminAuthContext'
import { CartProvider } from './context/CartContext'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminOverviewPage from './pages/admin/AdminOverviewPage'
import AdminSectionPlaceholder from './pages/admin/AdminSectionPlaceholder'
import CartPage from './pages/CartPage'
import CatalogPage from './pages/CatalogPage'
import CheckoutPage from './pages/CheckoutPage'
import HomePage from './pages/HomePage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'
import PaymentPage from './pages/PaymentPage'
import ProductDetailPage from './pages/ProductDetailPage'
import ShopPage from './pages/ShopPage'

function ScrollToTop() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname, search])
  return null
}

function StorefrontShell() {
  const [showSplash, setShowSplash] = useState(true)

  return (
    <div className="flex min-h-screen flex-col bg-cream text-cocoa">
      {showSplash && <SplashIntro onComplete={() => setShowSplash(false)} />}
      <MinimalAmbience />
      <AnnouncementBar />
      <Navbar />
      <CartDrawer />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:categorySlug" element={<ShopPage />} />
          <Route path="/products" element={<CatalogPage />} />
          <Route path="/collections/:collectionSlug" element={<CatalogPage />} />
          <Route path="/products/:productId" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <CartProvider>
          <ScrollToTop />
          <Routes>
            {/* Standalone Admin Routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route
              path="/admin"
              element={
                <ProtectedAdminRoute>
                  <AdminLayout />
                </ProtectedAdminRoute>
              }
            >
              <Route index element={<AdminOverviewPage />} />
              <Route
                path="products"
                element={
                  <AdminSectionPlaceholder
                    title="Manage Products"
                    description="Create, edit, and organise ready-made cakes, cupcakes, donuts, croissants, brownies, and cheesecakes."
                  />
                }
              />
              <Route
                path="categories"
                element={
                  <AdminSectionPlaceholder
                    title="Manage Categories"
                    description="Manage bakery categories across the Signature Collection and Little Delights."
                  />
                }
              />
              <Route
                path="inventory"
                element={
                  <AdminSectionPlaceholder
                    title="Manage Inventory"
                    description="View and update stock availability for cake weights, boxes, and daily bakery items."
                  />
                }
              />
              <Route
                path="orders"
                element={
                  <AdminSectionPlaceholder
                    title="Manage Orders"
                    description="Inspect incoming guest orders, delivery slots, cake messages, and demo payment statuses."
                  />
                }
              />
            </Route>

            {/* Customer Storefront */}
            <Route path="/*" element={<StorefrontShell />} />
          </Routes>
        </CartProvider>
      </AdminAuthProvider>
    </BrowserRouter>
  )
}
