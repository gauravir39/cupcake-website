import { useRef, useState } from 'react'
import {
  AlertCircle,
  Edit2,
  ImagePlus,
  Plus,
  Star,
  Trash2,
  X,
} from 'lucide-react'
import { useProducts } from '../../context/ProductContext'
import { ALL_CATEGORIES, formatPrice } from '../../data/products'
import {
  getProductBasePrice,
  getProductTotalStock,
  isProductCurrentlyAvailable,
  validateProductForm,
} from '../../utils/productCatalogHelpers'

const EMPTY_FORM = {
  name: '',
  description: '',
  category: ALL_CATEGORIES[0],
  price: '',
  stock: '',
  image: '',
  available: true,
  isBestseller: false,
}

export default function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [notice, setNotice] = useState('')
  const fileInputRef = useRef(null)

  const showNotice = (msg) => {
    setNotice(msg)
    window.setTimeout(() => setNotice(''), 2600)
  }

  const openAddModal = () => {
    setEditingProduct(null)
    setForm(EMPTY_FORM)
    setErrors({})
    setModalOpen(true)
  }

  const openEditModal = (product) => {
    setEditingProduct(product)
    setForm({
      name: product.name,
      description: product.description,
      category: product.category,
      price: String(getProductBasePrice(product)),
      stock: String(product.variants?.[0]?.stock ?? getProductTotalStock(product)),
      image: product.image || '',
      available: product.available !== false,
      isBestseller: Boolean(product.isBestseller),
    })
    setErrors({})
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingProduct(null)
    setErrors({})
  }

  const handleFieldChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }))
    }
  }

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        image: 'Please select a valid image file (JPG, PNG, or WebP).',
      }))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleFieldChange('image', reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validateProductForm(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    if (editingProduct) {
      updateProduct(editingProduct.id, form)
      showNotice(`Updated "${form.name.trim()}"`)
    } else {
      addProduct(form)
      showNotice(`Added "${form.name.trim()}"`)
    }
    closeModal()
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    deleteProduct(deleteTarget.id)
    showNotice(`Deleted "${deleteTarget.name}"`)
    setDeleteTarget(null)
  }

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-[-0.02em] text-[#4A2E22]">
            Manage Products
          </h1>
          <p className="mt-1 text-sm text-[#7D5E4F]">
            {products.length} {products.length === 1 ? 'product' : 'products'}{' '}
            in catalogue &middot; Changes reflect immediately in the storefront
            listing.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-cocoa px-5 text-sm font-semibold text-cream shadow-[var(--shadow-bakery-soft)] transition-colors hover:bg-cocoa-deep cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add New Product</span>
        </button>
      </div>

      {notice && (
        <div
          role="status"
          className="rounded-xl border border-[#CBE4CE] bg-[#E5F4E6] px-4 py-2.5 text-sm font-medium text-[#2E6F40]"
        >
          {notice}
        </div>
      )}

      {/* Products Table Card */}
      <section className="overflow-hidden rounded-[20px] border border-[#EFE0D9] bg-white shadow-[0_6px_20px_-10px_rgba(74,46,34,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#F2E5DE] bg-[#FFF9F4] text-xs font-semibold uppercase tracking-[0.06em] text-[#8A6A5A]">
                <th className="px-5 py-3.5">Product</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Price</th>
                <th className="px-4 py-3.5">Stock</th>
                <th className="px-4 py-3.5">Availability</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F6ECE7]">
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-[#8A6A5A]"
                  >
                    No products in the catalogue yet. Click &ldquo;Add New
                    Product&rdquo; to create one.
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const basePrice = getProductBasePrice(product)
                  const stockTotal = getProductTotalStock(product)
                  const isAvailable = isProductCurrentlyAvailable(product)

                  return (
                    <tr
                      key={product.id}
                      className="transition-colors hover:bg-[#FFF9F4]/60"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={product.image}
                            alt={product.imageAlt || product.name}
                            className="h-12 w-12 shrink-0 rounded-xl bg-blush/30 object-cover"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#4A2E22] line-clamp-1">
                              {product.name}
                            </p>
                            {product.isBestseller && (
                              <span className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-[#FCE9EC] px-2 py-0.5 text-[10px] font-bold text-[#9E4658]">
                                <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                                Bestseller
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-[#6B4A3A] whitespace-nowrap">
                        {product.category}
                      </td>

                      <td className="px-4 py-3.5 font-semibold text-[#4A2E22] tabular-nums whitespace-nowrap">
                        {formatPrice(basePrice)}
                      </td>

                      <td className="px-4 py-3.5 font-medium text-[#4A2E22] tabular-nums whitespace-nowrap">
                        {stockTotal}
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {product.available === false ? (
                          <span className="inline-block rounded-full bg-[#FDF2F2] px-3 py-1 text-xs font-semibold text-[#9E3B3B]">
                            Unavailable
                          </span>
                        ) : isAvailable ? (
                          <span className="inline-block rounded-full bg-[#E5F4E6] px-3 py-1 text-xs font-semibold text-[#2E6F40]">
                            Available
                          </span>
                        ) : (
                          <span className="inline-block rounded-full bg-[#FDEEDB] px-3 py-1 text-xs font-semibold text-[#B86E22]">
                            Out of Stock
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(product)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E6D5CD] bg-white px-3.5 text-xs font-semibold text-[#4A2E22] transition-colors hover:bg-[#FCE9EC]/60 cursor-pointer"
                          >
                            <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(product)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#F0D3D3] bg-white px-3.5 text-xs font-semibold text-[#9E3B3B] transition-colors hover:bg-[#FDF2F2] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <div
            className="fixed inset-0 bg-cocoa/40 backdrop-blur-[2px]"
            onClick={closeModal}
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#EFE0D9] bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-[#F2E5DE] pb-4">
              <h2
                id="product-modal-title"
                className="font-serif text-2xl font-semibold text-[#4A2E22]"
              >
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6B4A3A] hover:bg-[#FCE9EC] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {/* Product Image Upload */}
              <div>
                <span className="block text-sm font-semibold text-[#4A2E22]">
                  Product Image
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#E6D5CD] bg-[#FFF9F4]">
                    {form.image ? (
                      <img
                        src={form.image}
                        alt="Product preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ImagePlus className="h-7 w-7 text-[#C4A5AC]" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D8C5BC] bg-white px-4 text-xs font-semibold text-[#4A2E22] hover:bg-[#FCE9EC]/60 cursor-pointer"
                      >
                        <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{form.image ? 'Replace Image' : 'Upload Image'}</span>
                      </button>
                      {form.image && (
                        <button
                          type="button"
                          onClick={() => {
                            handleFieldChange('image', '')
                            if (fileInputRef.current) fileInputRef.current.value = ''
                          }}
                          className="inline-flex h-9 items-center rounded-full px-3 text-xs font-semibold text-[#9E3B3B] hover:bg-[#FDF2F2] cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-[#8A6A5A]">
                      JPG, PNG, or WebP. Stored locally in demo mode.
                    </p>
                  </div>
                </div>
                {errors.image && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#9E3B3B]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{errors.image}</span>
                  </p>
                )}
              </div>

              {/* Product Name */}
              <div>
                <label
                  htmlFor="prod-name"
                  className="block text-sm font-semibold text-[#4A2E22]"
                >
                  Product Name *
                </label>
                <input
                  id="prod-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder="e.g., Strawberry Velvet Cupcakes"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#DFCFC7] bg-white px-4 text-sm text-[#4A2E22] focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/50"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-[#9E3B3B]">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="prod-desc"
                  className="block text-sm font-semibold text-[#4A2E22]"
                >
                  Description *
                </label>
                <textarea
                  id="prod-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  placeholder="Brief description of the bakery product"
                  className="mt-1.5 w-full rounded-xl border border-[#DFCFC7] bg-white px-4 py-2.5 text-sm text-[#4A2E22] focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/50"
                />
                {errors.description && (
                  <p className="mt-1 text-xs font-medium text-[#9E3B3B]">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Category, Price, Stock */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="prod-category"
                    className="block text-sm font-semibold text-[#4A2E22]"
                  >
                    Category *
                  </label>
                  <select
                    id="prod-category"
                    value={form.category}
                    onChange={(e) => handleFieldChange('category', e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#DFCFC7] bg-white px-3 text-sm text-[#4A2E22] focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/50"
                  >
                    {ALL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="prod-price"
                    className="block text-sm font-semibold text-[#4A2E22]"
                  >
                    Price (₹) *
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) => handleFieldChange('price', e.target.value)}
                    placeholder="e.g., 790"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#DFCFC7] bg-white px-3.5 text-sm text-[#4A2E22] tabular-nums focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/50"
                  />
                  {errors.price && (
                    <p className="mt-1 text-xs font-medium text-[#9E3B3B]">
                      {errors.price}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="prod-stock"
                    className="block text-sm font-semibold text-[#4A2E22]"
                  >
                    Available Stock *
                  </label>
                  <input
                    id="prod-stock"
                    type="number"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={(e) => handleFieldChange('stock', e.target.value)}
                    placeholder="e.g., 12"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#DFCFC7] bg-white px-3.5 text-sm text-[#4A2E22] tabular-nums focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/50"
                  />
                  {errors.stock && (
                    <p className="mt-1 text-xs font-medium text-[#9E3B3B]">
                      {errors.stock}
                    </p>
                  )}
                </div>
              </div>

              {/* Availability & Bestseller Status */}
              <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#EFE0D9] bg-[#FFF9F4] px-4 py-3">
                  <span className="text-sm font-semibold text-[#4A2E22]">
                    Availability Status
                  </span>
                  <select
                    value={form.available ? 'available' : 'unavailable'}
                    onChange={(e) =>
                      handleFieldChange('available', e.target.value === 'available')
                    }
                    className="rounded-lg border border-[#DFCFC7] bg-white px-2.5 py-1 text-xs font-semibold text-[#4A2E22]"
                  >
                    <option value="available">Available</option>
                    <option value="unavailable">Unavailable</option>
                  </select>
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#EFE0D9] bg-[#FFF9F4] px-4 py-3">
                  <span className="text-sm font-semibold text-[#4A2E22]">
                    Bestseller Status
                  </span>
                  <input
                    type="checkbox"
                    checked={form.isBestseller}
                    onChange={(e) =>
                      handleFieldChange('isBestseller', e.target.checked)
                    }
                    className="h-4 w-4 accent-[#6B4A3A] cursor-pointer"
                  />
                </label>
              </div>

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 border-t border-[#F2E5DE] pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex h-11 items-center rounded-full border border-[#DFCFC7] px-5 text-sm font-semibold text-[#4A2E22] hover:bg-[#FFF9F4] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center rounded-full bg-cocoa px-6 text-sm font-semibold text-cream hover:bg-cocoa-deep cursor-pointer"
                >
                  {editingProduct ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div
            className="fixed inset-0 bg-cocoa/40 backdrop-blur-[2px]"
            onClick={() => setDeleteTarget(null)}
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#EFE0D9] bg-white p-6 shadow-2xl">
            <h2
              id="delete-modal-title"
              className="font-serif text-xl font-semibold text-[#4A2E22]"
            >
              Delete Product?
            </h2>
            <p className="mt-2 text-sm text-[#7D5E4F]">
              Are you sure you want to delete{' '}
              <strong className="font-semibold text-[#4A2E22]">
                {deleteTarget.name}
              </strong>
              ? This will remove it from the product listing immediately.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="inline-flex h-10 items-center rounded-full border border-[#DFCFC7] px-5 text-sm font-semibold text-[#4A2E22] hover:bg-[#FFF9F4] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="inline-flex h-10 items-center rounded-full bg-[#9E3B3B] px-5 text-sm font-semibold text-white hover:bg-[#822E2E] cursor-pointer"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
