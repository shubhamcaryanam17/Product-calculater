import { useMemo, useState } from 'react'
import { Edit2, Plus, Search, Trash2 } from 'lucide-react'
import { FormField, inputClass } from '../calculator/FormField'
import EmptyState from '../components/EmptyState'
import Modal, { ConfirmDialog } from '../components/Modal'
import PageHeader from '../components/PageHeader'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { generateId } from '../utils/formatters'

export default function ManageModelsPage() {
  const { categories, brands, products, models, setModels, variants } = useAppData()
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
    productId: '',
  })
  const [errors, setErrors] = useState({})

  const filtered = useMemo(() => {
    return models.filter((m) => {
      if (catFilter && m.categoryId !== catFilter) return false
      if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [models, search, catFilter])

  const catName = (id) => categories.find((c) => c.id === id)?.name || '—'
  const brandName = (id) => brands.find((b) => b.id === id)?.name || '—'
  const prodName = (id) => products.find((p) => p.id === id)?.name || '—'
  const formBrands = brands.filter((b) => b.categoryId === form.categoryId)
  const formProducts = products.filter((p) => p.categoryId === form.categoryId)

  const openAdd = () => {
    setEditing(null)
    setForm({ name: '', categoryId: catFilter || categories[0]?.id || '', brandId: '', productId: '' })
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (m) => {
    setEditing(m)
    setForm({ name: m.name, categoryId: m.categoryId, brandId: m.brandId, productId: m.productId || '' })
    setErrors({})
    setModalOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Model name is required.'
    if (!form.categoryId) errs.categoryId = 'Select a category.'
    if (!form.brandId) errs.brandId = 'Select a brand.'
    if (Object.keys(errs).length) return setErrors(errs)

    if (editing) {
      setModels((prev) =>
        prev.map((m) =>
          m.id === editing.id
            ? { ...m, name: form.name.trim(), categoryId: form.categoryId, brandId: form.brandId, productId: form.productId }
            : m
        )
      )
      showToast(`Model "${form.name.trim()}" updated.`, 'success')
    } else {
      const next = {
        id: generateId('mod').toLowerCase(),
        name: form.name.trim(),
        categoryId: form.categoryId,
        brandId: form.brandId,
        productId: form.productId,
      }
      setModels((prev) => [next, ...prev])
      showToast(`Model "${next.name}" added.`, 'success')
    }
    setModalOpen(false)
  }

  const handleDelete = (m) => {
    setModels((prev) => prev.filter((item) => item.id !== m.id))
    showToast(`Model "${m.name}" deleted.`, 'success')
  }

  return (
    <div>
      <PageHeader
        title="Manage Models"
        description="Maintain brand-linked models available in the public calculator dropdowns."
        actions={
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Model
          </button>
        }
      />

      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search model name..."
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
          <EmptyState title="No models found" description="Add a model or change your filter." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3">Model Name</th>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Product Line</th>
                  <th className="px-4 py-3 text-center">Variants</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3.5 font-bold text-slate-900">{m.name}</td>
                    <td className="px-4 py-3.5 text-slate-700 font-medium">{brandName(m.brandId)}</td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        {catName(m.categoryId)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500 text-xs">{prodName(m.productId)}</td>
                    <td className="px-4 py-3.5 text-center font-semibold text-slate-700">
                      {variants.filter((v) => v.modelId === m.id).length}
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(m)}
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(m)}
                          className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Model' : 'Add Model'}>
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Model Name" required error={errors.name}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => {
                setForm((p) => ({ ...p, name: e.target.value }))
                setErrors((p) => ({ ...p, name: undefined }))
              }}
              placeholder="e.g. Swift, iPhone 15, Bravia X82L"
              className={inputClass(errors.name)}
            />
          </FormField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Category" required error={errors.categoryId}>
              <select
                value={form.categoryId}
                onChange={(e) => setForm((p) => ({ ...p, categoryId: e.target.value, brandId: '', productId: '' }))}
                className={inputClass(errors.categoryId)}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Brand" required error={errors.brandId}>
              <select
                value={form.brandId}
                onChange={(e) => setForm((p) => ({ ...p, brandId: e.target.value }))}
                className={inputClass(errors.brandId)}
              >
                <option value="">Select Brand</option>
                {formBrands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
          <FormField label="Product Line (Optional)">
            <select
              value={form.productId}
              onChange={(e) => setForm((p) => ({ ...p, productId: e.target.value }))}
              className={inputClass()}
            >
              <option value="">None</option>
              {formProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </FormField>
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
              {editing ? 'Update Model' : 'Add Model'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
        title="Delete Model"
        message={`Delete model "${deleteTarget?.name}"?`}
      />
    </div>
  )
}
