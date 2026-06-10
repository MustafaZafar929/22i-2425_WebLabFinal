import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from '../components/layout/Layout.jsx'

const Analytics = lazy(() => import('../pages/Analytics.jsx'))
const Products = lazy(() => import('../pages/Products.jsx'))
const ProductForm = lazy(() => import('../pages/ProductForm.jsx'))
const Ecommerce = lazy(() => import('../pages/Ecommerce.jsx'))
const Logistics = lazy(() => import('../pages/Logistics.jsx'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-text-muted">Loading...</p>
      </div>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Analytics />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/new" element={<ProductForm />} />
          <Route path="/products/edit/:id" element={<ProductForm />} />
          <Route path="/ecommerce" element={<Ecommerce />} />
          <Route path="/logistics" element={<Logistics />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
