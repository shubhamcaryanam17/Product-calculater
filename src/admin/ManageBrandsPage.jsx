import { useMemo, useState } from 'react'
import { Edit2, Plus, Search, Trash2 } from 'lucide-react'
import { FormField, inputClass } from '../calculator/FormField'
import EmptyState from '../components/EmptyState'
import ImageUpload from '../components/ImageUpload'
import Modal, { ConfirmDialog } from '../components/Modal'
import PageHeader from '../components/PageHeader'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { generateId } from '../utils/formatters'

export default function ManageBrandsPage() {
  const { categories, brands, setBrands, models } = useAppData()
  const { showToast } = useToast()

  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState({ name: '', categoryId: categories[0]?.id || '', logo: '' })
  const [errors, setErrors] = useState({})

  const filtered = useMemo(() => {
    return brands.filter((b) => {
      if (catFilter && b.categoryId !== catFilter) return false
      if (search && !b.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [brands, search, catFilter])

  const getCategoryName = (id) => categories.find((c) => c.id === id)?.name || 'Unassigned'

  const openAdd = () => {
    setEditing(null)
    setForm({ name: '', categoryId: catFilter || categories[0]?.id || '', logo: '' })
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (brand) => {
    setEditing(brand)
    setForm({ name: brand.name, categoryId: brand.categoryId, logo: brand.logo || '' })
    setErrors({})
    setModalOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Brand name is required.'
    if (!form.categoryId) errs.categoryId = 'Select a category.'
    if (Object.keys(errs).length) return setErrors(errs)

    if (editing) {
      setBrands((prev) =>
        prev.map((b) =>
          b.id === editing.id
            ? { ...b, name: form.name.trim(), categoryId: form.categoryId, logo: form.logo }
            : b
        )
      )
      showToast(`Brand "${form.name.trim()}" updated.`, 'success')
    } else {
      const next = {
        id: generateId('br').toLowerCase(),
        name: form.name.trim(),
        categoryId: form.categoryId,
        logo: form.logo,
        active: true,
      }
      setBrands((prev) => [next, ...prev])
      showToast(`Brand "${next.name}" added.`, 'success')
    }
    setModalOpen(false)
  }

  const handleDelete = (brand) => {
    setBrands((prev) => prev.filter((b) => b.id !== brand.id))
    showToast(`Brand "${brand.name}" deleted.`, 'success')
  }

  return (
    <div>
      <PageHeader
        title="Manage Brands"
        description="Add, edit, delete brands, upload logos, and assign them to categories."
        actions={
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Brand
          </button>
        }
      />

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search brand name..."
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

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        {filtered.length === 0 ? (
          <EmptyState title="No brands found" description="Try changing the filter or add a new brand." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3">Brand</th>
                  <th className="px-4 py-3">Assigned Category</th>
                  <th className="px-4 py-3 text-center">Models</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((brand) => {
                  const modelCount = models.filter((m) => m.brandId === brand.id).length
                  return (
                    <tr key={brand.id} className="hover:bg-slate-50">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0">
                            {brand.logo ? (
                              <img src={brand.logo} alt={brand.name} className="h-full w-full object-contain p-1" />
                            ) : (
                              <span className="text-xs font-extrabold text-slate-500">
                                {brand.name.slice(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <span className="font-bold text-slate-900">{brand.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                          {getCategoryName(brand.categoryId)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-center font-semibold text-slate-700">{modelCount}</td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(brand)}
                            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                            title="Edit Brand"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(brand)}
                            className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                            title="Delete Brand"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Brand' : 'Add Brand'}>
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Brand Name" required error={errors.name}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => {
                setForm((p) => ({ ...p, name: e.target.value }))
                setErrors((p) => ({ ...p, name: undefined }))
              }}
              placeholder="e.g. Sony"
              className={inputClass(errors.name)}
            />
          </FormField>
          <FormField label="Assign Category" required error={errors.categoryId}>
            <select
              value={form.categoryId}
              onChange={(e) => setForm((p) => ({ ...p, categoryId: e.target.value }))}
              className={inputClass(errors.categoryId)}
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </FormField>
          <ImageUpload
            label="Brand Logo"
            value={form.logo}
            onChange={(logo) => setForm((p) => ({ ...p, logo }))}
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
              {editing ? 'Update Brand' : 'Add Brand'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
        title="Delete Brand"
        message={`Delete brand "${deleteTarget?.name}"?`}
      />
    </div>
  )
}
