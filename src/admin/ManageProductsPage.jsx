import { useMemo, useState } from 'react'
import { Edit2, Image as ImageIcon, Plus, Search, Trash2 } from 'lucide-react'
import { FormField, inputClass } from '../calculator/FormField'
import EmptyState from '../components/EmptyState'
import ImageUpload from '../components/ImageUpload'
import Modal, { ConfirmDialog } from '../components/Modal'
import PageHeader from '../components/PageHeader'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { generateId } from '../utils/formatters'

export default function ManageProductsPage() {
  const { categories, brands, products, setProducts } = useAppData()
  const { showToast } = useToast()

  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState({
    name: '',
    categoryId: categories[0]?.id || '',
    brandId: '',
    description: '',
    image: '',
  })
  const [errors, setErrors] = useState({})

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (catFilter && p.categoryId !== catFilter) return false
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [products, search, catFilter])

  const catName = (id) => categories.find((c) => c.id === id)?.name || '—'
  const brandName = (id) => brands.find((b) => b.id === id)?.name || '—'
  const formBrands = brands.filter((b) => b.categoryId === form.categoryId)

  const openAdd = () => {
    const cid = catFilter || categories[0]?.id || ''
    setEditing(null)
    setForm({ name: '', categoryId: cid, brandId: '', description: '', image: '' })
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (product) => {
    setEditing(product)
    setForm({
      name: product.name,
      categoryId: product.categoryId,
      brandId: product.brandId || '',
      description: product.description || '',
      image: product.image || '',
    })
    setErrors({})
    setModalOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Product name is required.'
    if (!form.categoryId) errs.categoryId = 'Select a category.'
    if (Object.keys(errs).length) return setErrors(errs)

    if (editing) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editing.id
            ? {
                ...p,
                name: form.name.trim(),
                categoryId: form.categoryId,
                brandId: form.brandId,
                description: form.description.trim(),
                image: form.image,
              }
            : p
        )
      )
      showToast(`Product "${form.name.trim()}" updated.`, 'success')
    } else {
      const next = {
        id: generateId('prod').toLowerCase(),
        name: form.name.trim(),
        categoryId: form.categoryId,
        brandId: form.brandId,
        description: form.description.trim(),
        image: form.image,
      }
      setProducts((prev) => [next, ...prev])
      showToast(`Product "${next.name}" added.`, 'success')
    }
    setModalOpen(false)
  }

  const handleDelete = (prod) => {
    setProducts((prev) => prev.filter((p) => p.id !== prod.id))
    showToast(`Product "${prod.name}" deleted.`, 'success')
  }

  return (
    <div>
      <PageHeader
        title="Manage Products"
        description="Manage product lines and upload product images across categories."
        actions={
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        }
      />

      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm sm:w-56 focus:border-orange-500 focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200">
          <EmptyState title="No products found" description="Try another search or add a new product." />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col"
            >
              <div className="h-36 bg-slate-100 flex items-center justify-center overflow-hidden border-b border-slate-200">
                {prod.image ? (
                  <img src={prod.image} alt={prod.name} className="h-full w-full object-cover" />
                ) : (
                  <ImageIcon className="h-9 w-9 text-slate-300" />
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-[11px] font-semibold mb-1.5">
                  <span className="rounded-full bg-orange-50 text-orange-700 px-2 py-0.5">
                    {catName(prod.categoryId)}
                  </span>
                  {prod.brandId && (
                    <span className="rounded-full bg-slate-100 text-slate-600 px-2 py-0.5">
                      {brandName(prod.brandId)}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-slate-900">{prod.name}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 flex-1">
                  {prod.description || 'No description provided.'}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(prod)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Edit2 className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(prod)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Product' : 'Add Product'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Product Name" required error={errors.name}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => {
                setForm((p) => ({ ...p, name: e.target.value }))
                setErrors((p) => ({ ...p, name: undefined }))
              }}
              placeholder="e.g. Front Load Automatic"
              className={inputClass(errors.name)}
            />
          </FormField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Category" required error={errors.categoryId}>
              <select
                value={form.categoryId}
                onChange={(e) => setForm((p) => ({ ...p, categoryId: e.target.value, brandId: '' }))}
                className={inputClass(errors.categoryId)}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Brand (Optional)">
              <select
                value={form.brandId}
                onChange={(e) => setForm((p) => ({ ...p, brandId: e.target.value }))}
                className={inputClass()}
              >
                <option value="">Any Brand</option>
                {formBrands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
          <FormField label="Description">
            <textarea
              rows="2"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Short summary"
              className={inputClass()}
            />
          </FormField>
          <ImageUpload
            label="Product Image"
            value={form.image}
            onChange={(image) => setForm((p) => ({ ...p, image }))}
          />
          <div className="pt-3 flex justify-end gap-2.5 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-orange-500 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer"
            >
              {editing ? 'Update Product' : 'Add Product'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
        title="Delete Product"
        message={`Delete product "${deleteTarget?.name}"?`}
      />
    </div>
  )
}
