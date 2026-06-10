import { useLocation } from 'react-router-dom'
import { Bell, Search, User } from 'lucide-react'

const pageTitles = {
  '/': 'Analytics Dashboard',
  '/products': 'Products Management',
  '/products/new': 'Add New Product',
  '/ecommerce': 'E-commerce Insights',
  '/logistics': 'Logistics Management',
}

function getPageTitle(pathname) {
  if (pathname === '/') return pageTitles['/']
  if (pathname.startsWith('/products/edit/')) return 'Edit Product'
  return pageTitles[pathname] || 'Dashboard'
}

export default function Header() {
  const location = useLocation()
  const title = getPageTitle(location.pathname)

  return (
    <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-6 sticky top-0 z-20">
      <div>
        <h1 className="text-lg font-semibold text-text-primary">{title}</h1>
        <p className="text-xs text-text-muted mt-0.5">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 rounded-lg text-text-muted hover:text-text-secondary hover:bg-background transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button className="p-2 rounded-lg text-text-muted hover:text-text-secondary hover:bg-background transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger" />
        </button>
        <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center ml-2">
          <User className="w-4 h-4 text-primary" />
        </div>
      </div>
    </header>
  )
}
