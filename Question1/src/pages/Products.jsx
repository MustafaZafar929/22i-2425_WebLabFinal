import { useEffect, useState, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Edit, Package } from 'lucide-react'
import { useDashboard } from '../context/DashboardContext.jsx'
import { getProducts, searchProducts } from '../services/api.js'

export default function Products() {
  const { productList, setProductList, selectedProductId, clearSelectedProduct, setSelectedProductId } = useDashboard()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState(null)
  const [isSearching, setIsSearching] = useState(false)
  const debounceRef = useRef(null)

  const displayProducts = searchResults !== null ? searchResults : productList

  useEffect(() => {
    if (productList.length === 0) {
      getProducts(30)
        .then((products) => setProductList(products))
        .catch(() => {})
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearch = useCallback((value) => {
    setSearchQuery(value)

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    if (value.trim() === '') {
      setSearchResults(null)
      return
    }

    debounceRef.current = setTimeout(async () => {
      setIsSearching(true)
      try {
        const results = await searchProducts(value)
        setSearchResults(results)
      } catch {
        setSearchResults([])
      } finally {
        setIsSearching(false)
      }
    }, 350)
  }, [])

  const handleEdit = (productId) => {
    setSelectedProductId(productId)
    navigate(`/products/edit/${productId}`)
  }

  const handleAddNew = () => {
    clearSelectedProduct()
    navigate('/products/new')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Products</h2>
          <p className="text-sm text-text-muted mt-1">
            {displayProducts.length} products total
          </p>
        </div>
        <button onClick={handleAddNew} className="btn-primary">
          + Add Product
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search products..."
          className="input-field pl-10 w-full sm:w-80"
        />
        {isSearching && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      {/* Product Grid */}
      {displayProducts.length === 0 ? (
        <div className="card flex flex-col items-center justify-center py-16">
          <Package className="w-12 h-12 text-text-muted mb-4" />
          <p className="text-text-muted text-sm">No products found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {displayProducts.map((product) => {
            const isSelected = selectedProductId === product.id
            return (
              <div
                key={product.id}
                className={`card p-4 transition-all duration-150 hover:shadow-card-hover ${
                  isSelected
                    ? 'ring-2 ring-primary border-primary bg-primary-light/20'
                    : ''
                }`}
              >
                {/* Thumbnail */}
                <div className="aspect-square rounded-lg bg-background overflow-hidden mb-4">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-text-primary text-sm line-clamp-1">
                    {product.title}
                  </h3>
                  <p className="text-xs text-text-muted uppercase tracking-wider">
                    {product.category}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-lg font-semibold text-text-primary">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className={`badge ${product.stock > 50 ? 'badge-success' : product.stock > 20 ? 'badge-warning' : 'badge-danger'}`}>
                      {product.stock} in stock
                    </span>
                  </div>
                </div>

                {/* Edit button */}
                <button
                  onClick={() => handleEdit(product.id)}
                  className="mt-3 w-full flex items-center justify-center gap-2 btn-secondary py-2 text-xs"
                >
                  <Edit className="w-3.5 h-3.5" />
                  Edit Product
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
