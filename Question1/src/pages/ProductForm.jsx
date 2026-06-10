import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { ArrowLeft, Save, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { useDashboard } from '../context/DashboardContext.jsx'
import { getProducts, addProduct, updateProduct } from '../services/api.js'

export default function ProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditMode = Boolean(id)
  const { productList, addProductToList, updateProductInList, setLoading } = useDashboard()

  const [initialLoading, setInitialLoading] = useState(isEditMode)
  const [toast, setToast] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: '',
      category: '',
      price: '',
      stock: '',
    },
  })

  useEffect(() => {
    if (isEditMode && id) {
      setInitialLoading(true)
      // Try to find product in context first
      const existing = productList.find((p) => p.id === Number(id))
      if (existing) {
        reset({
          title: existing.title,
          category: existing.category,
          price: existing.price,
          stock: existing.stock,
        })
        setInitialLoading(false)
      } else {
        // Fetch from API if not in context
        getProducts(100)
          .then((products) => {
            const found = products.find((p) => p.id === Number(id))
            if (found) {
              reset({
                title: found.title,
                category: found.category,
                price: found.price,
                stock: found.stock,
              })
            }
          })
          .catch(() => {})
          .finally(() => setInitialLoading(false))
      }
    }
  }, [id, isEditMode]) // eslint-disable-line react-hooks/exhaustive-deps

  const showToast = (type, message) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 4000)
  }

  const onSubmit = async (formData) => {
    setLoading(true)
    try {
      const payload = {
        title: formData.title,
        category: formData.category,
        price: Number(formData.price),
        stock: Number(formData.stock),
      }

      if (isEditMode) {
        const result = await updateProduct(id, payload)
        updateProductInList({ ...result, id: Number(id) })
        showToast('success', 'Product updated successfully')
      } else {
        const result = await addProduct(payload)
        addProductToList({ ...result, id: result.id || Date.now() })
        showToast('success', 'Product added successfully')
        reset({ title: '', category: '', price: '', stock: '' })
      }
    } catch (error) {
      showToast('error', error.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 text-primary animate-spin" />
        <span className="ml-3 text-sm text-text-muted">Loading product...</span>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-sm font-medium animate-slide-in ${
            toast.type === 'success'
              ? 'bg-success-light text-success border border-success/20'
              : 'bg-danger-light text-danger border border-danger/20'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle className="w-4 h-4" />
          ) : (
            <AlertCircle className="w-4 h-4" />
          )}
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/products')}
          className="p-2 rounded-lg hover:bg-background text-text-muted hover:text-text-secondary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-xl font-semibold text-text-primary">
            {isEditMode ? 'Edit Product' : 'Add New Product'}
          </h2>
          <p className="text-sm text-text-muted mt-1">
            {isEditMode ? 'Update product information' : 'Create a new product entry'}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="card space-y-5">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-text-primary mb-1.5">
            Title <span className="text-danger">*</span>
          </label>
          <input
            id="title"
            type="text"
            {...register('title', {
              required: 'Title is required',
              minLength: { value: 2, message: 'Title must be at least 2 characters' },
            })}
            className={`input-field ${errors.title ? 'border-danger focus:ring-danger focus:border-danger' : ''}`}
            placeholder="Enter product title"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-danger">{errors.title.message}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-text-primary mb-1.5">
            Category <span className="text-danger">*</span>
          </label>
          <input
            id="category"
            type="text"
            {...register('category', {
              required: 'Category is required',
              minLength: { value: 2, message: 'Category must be at least 2 characters' },
            })}
            className={`input-field ${errors.category ? 'border-danger focus:ring-danger focus:border-danger' : ''}`}
            placeholder="Enter product category"
          />
          {errors.category && (
            <p className="mt-1 text-xs text-danger">{errors.category.message}</p>
          )}
        </div>

        {/* Price & Stock row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-text-primary mb-1.5">
              Price ($) <span className="text-danger">*</span>
            </label>
            <input
              id="price"
              type="number"
              step="0.01"
              min="0.01"
              {...register('price', {
                required: 'Price is required',
                min: { value: 0.01, message: 'Price must be greater than 0' },
                valueAsNumber: true,
              })}
              className={`input-field ${errors.price ? 'border-danger focus:ring-danger focus:border-danger' : ''}`}
              placeholder="0.00"
            />
            {errors.price && (
              <p className="mt-1 text-xs text-danger">{errors.price.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-text-primary mb-1.5">
              Stock <span className="text-danger">*</span>
            </label>
            <input
              id="stock"
              type="number"
              min="0"
              step="1"
              {...register('stock', {
                required: 'Stock is required',
                min: { value: 0, message: 'Stock cannot be negative' },
                valueAsNumber: true,
              })}
              className={`input-field ${errors.stock ? 'border-danger focus:ring-danger focus:border-danger' : ''}`}
              placeholder="0"
            />
            {errors.stock && (
              <p className="mt-1 text-xs text-danger">{errors.stock.message}</p>
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary flex items-center gap-2"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {isEditMode ? 'Update Product' : 'Add Product'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
