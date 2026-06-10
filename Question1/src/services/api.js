import axios from 'axios'

const API_BASE = 'https://dummyjson.com'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const message = error.response.data?.message || `Server error: ${error.response.status}`
      return Promise.reject(new Error(message))
    } else if (error.request) {
      return Promise.reject(new Error('Network error. Please check your connection.'))
    }
    return Promise.reject(error)
  }
)

export async function getProducts(limit = 30) {
  const { data } = await api.get(`/products?limit=${limit}`)
  return data.products
}

export async function searchProducts(query) {
  if (!query || query.trim() === '') {
    return getProducts(30)
  }
  const { data } = await api.get(`/products/search?q=${encodeURIComponent(query)}`)
  return data.products
}

export async function addProduct(productData) {
  const { data } = await api.post('/products/add', productData)
  return data
}

export async function updateProduct(id, productData) {
  const { data } = await api.put(`/products/${id}`, productData)
  return data
}
