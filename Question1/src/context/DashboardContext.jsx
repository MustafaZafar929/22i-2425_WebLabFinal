import { createContext, useContext, useState, useCallback } from 'react'

const DashboardContext = createContext(null)

export function DashboardProvider({ children }) {
  const [timeRange, setTimeRange] = useState('12months')
  const [productList, setProductList] = useState([])
  const [selectedProductId, setSelectedProductId] = useState(null)
  const [logisticFilters, setLogisticFilters] = useState({})
  const [loading, setLoading] = useState(false)

  const clearSelectedProduct = useCallback(() => {
    setSelectedProductId(null)
  }, [])

  const clearLogisticFilters = useCallback(() => {
    setLogisticFilters({})
  }, [])

  const updateProductInList = useCallback((updatedProduct) => {
    setProductList(prev =>
      prev.map(p => (p.id === updatedProduct.id ? updatedProduct : p))
    )
  }, [])

  const addProductToList = useCallback((newProduct) => {
    setProductList(prev => [newProduct, ...prev])
  }, [])

  const value = {
    timeRange,
    setTimeRange,
    productList,
    setProductList,
    selectedProductId,
    setSelectedProductId,
    logisticFilters,
    setLogisticFilters,
    loading,
    setLoading,
    clearSelectedProduct,
    clearLogisticFilters,
    updateProductInList,
    addProductToList,
  }

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider')
  }
  return context
}

export default DashboardContext
