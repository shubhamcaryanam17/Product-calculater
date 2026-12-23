import { useMemo, useState } from 'react'
import { Edit2, Plus, Search, Trash2 } from 'lucide-react'
import { FormField, inputClass } from '../calculator/FormField'
import EmptyState from '../components/EmptyState'
import Modal, { ConfirmDialog } from '../components/Modal'
import PageHeader from '../components/PageHeader'
import { CATEGORY_SPEC_OPTIONS } from '../data/seedData'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { generateId } from '../utils/formatters'

export default function ManageVariantsPage() {
  const { categories, brands, models, variants, setVariants } = useAppData()
  const { showToast } = useToast()

  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState({
    name: '',
    categoryId: 'cat-car',
    brandId: '',
    modelId: '',
    priceAdjustPercent: 0,
    fuelType: '',
    transmission: '',
  })
  const [errors, setErrors] = useState({})

  const filtered = useMemo(() => {
    return variants.filter((v) => {
      if (catFilter && v.categoryId !== catFilter) return false
      if (search && !v.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [variants, search, catFilter])

  const catName = (id) => categories.find((c) => c.id === id)?.name || '—'
  const brandName = (id) => brands.find((b) => b.id === id)?.name || '—'
  const modelName = (id) => models.find((m) => m.id === id)?.name || '—'
  const formBrands = brands.filter((b) => b.categoryId === form.categoryId)
  const formModels = models.filter((m) => m.brandId === form.brandId)

  const openAdd = () => {
    setEditing(null)
    setForm({
      name: '',
      categoryId: catFilter || categories[0]?.id || 'cat-car',
      brandId: '',
      modelId: '',
      priceAdjustPercent: 0,
      fuelType: '',
      transmission: '',
    })
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (v) => {
    setEditing(v)
    setForm({
      name: v.name,
      categoryId: v.categoryId,
      brandId: v.brandId,
      modelId: v.modelId,
      priceAdjustPercent: Number(v.priceAdjustPercent || 0),
      fuelType: v.fuelType || '',
      transmission: v.transmission || '',
    })
    setErrors({})
    setModalOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Variant name is required.'
    if (!form.categoryId) errs.categoryId = 'Select a category.'
    if (!form.brandId) errs.brandId = 'Select a brand.'
    if (!form.modelId) errs.modelId = 'Select a model.'
    if (Object.keys(errs).length) return setErrors(errs)

    const payload = {
      name: form.name.trim(),
      categoryId: form.categoryId,
      brandId: form.brandId,
      modelId: form.modelId,
      priceAdjustPercent: Number(form.priceAdjustPercent || 0),
      fuelType: form.fuelType,
      transmission: form.transmission,
    }

    if (editing) {
      setVariants((prev) => prev.map((v) => (v.id === editing.id ? { ...v, ...payload } : v)))
      showToast(`Variant "${payload.name}" updated.`, 'success')
    } else {
      setVariants((prev) => [{ id: generateId('var').toLowerCase(), ...payload }, ...prev])
      showToast(`Variant "${payload.name}" added.`, 'success')
    }
    setModalOpen(false)
  }

  const handleDelete = (v) => {
    setVariants((prev) => prev.filter((item) => item.id !== v.id))
    showToast(`Variant "${v.name}" deleted.`, 'success')
  }

  return (
    <div>
      <PageHeader
        title="Manage Variants"
        description="Configure model variants and their relative base-price adjustments."
        actions={
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Variant
          </button>
        }
      />

      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search variant name..."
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
          <EmptyState title="No variants found" description="Add a variant or adjust filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3">Variant</th>
                  <th className="px-4 py-3">Brand / Model</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Specs</th>
                  <th className="px-4 py-3 text-right">Price Adj.</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3.5 font-bold text-slate-900">{v.name}</td>
                    <td className="px-4 py-3.5 text-slate-700">
                      {brandName(v.brandId)} {modelName(v.modelId)}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{catName(v.categoryId)}</td>
                    <td className="px-4 py-3.5 text-xs text-slate-500">
                      {[v.fuelType, v.transmission].filter(Boolean).join(' • ') || '—'}
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold">
                      <span
                        className={
                          v.priceAdjustPercent > 0
                            ? 'text-emerald-600'
                            : v.priceAdjustPercent < 0
                              ? 'text-red-600'
                              : 'text-slate-600'
                        }
                      >
                        {v.priceAdjustPercent > 0 ? '+' : ''}
                        {v.priceAdjustPercent}%
                      </span>
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(v)}
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(v)}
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

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Variant' : 'Add Variant'}>
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Variant Name" required error={errors.name}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => {
                setForm((p) => ({ ...p, name: e.target.value }))
                setErrors((p) => ({ ...p, name: undefined }))
              }}
              placeholder="e.g. ZXI+ AGS"
              className={inputClass(errors.name)}
            />
          </FormField>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField label="Category" required error={errors.categoryId}>
              <select
                value={form.categoryId}
                onChange={(e) => setForm((p) => ({ ...p, categoryId: e.target.value, brandId: '', modelId: '' }))}
                className={inputClass(errors.categoryId)}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Brand" required error={errors.brandId}>
              <select
                value={form.brandId}
                onChange={(e) => setForm((p) => ({ ...p, brandId: e.target.value, modelId: '' }))}
                className={inputClass(errors.brandId)}
              >
                <option value="">Select</option>
                {formBrands.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Model" required error={errors.modelId}>
              <select
                value={form.modelId}
                onChange={(e) => setForm((p) => ({ ...p, modelId: e.target.value }))}
                className={inputClass(errors.modelId)}
              >
                <option value="">Select</option>
                {formModels.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </FormField>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField label="Price Adj. (%)">
              <input
                type="number"
                step="1"
                value={form.priceAdjustPercent}
                onChange={(e) => setForm((p) => ({ ...p, priceAdjustPercent: e.target.value }))}
                className={inputClass()}
              />
            </FormField>
            <FormField label="Fuel Type (Car)">
              <select
                value={form.fuelType}
                onChange={(e) => setForm((p) => ({ ...p, fuelType: e.target.value }))}
                className={inputClass()}
              >
                <option value="">Optional</option>
                {CATEGORY_SPEC_OPTIONS.fuelTypes.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Transmission (Car)">
              <select
                value={form.transmission}
                onChange={(e) => setForm((p) => ({ ...p, transmission: e.target.value }))}
                className={inputClass()}
              >
                <option value="">Optional</option>
                {CATEGORY_SPEC_OPTIONS.transmissions.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </FormField>
          </div>
          <div className="pt-3 flex justify-end gap-2.5 border-t border-slate-100">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-orange-500 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer">
              {editing ? 'Update Variant' : 'Add Variant'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
        title="Delete Variant"
        message={`Delete variant "${deleteTarget?.name}"?`}
      />
    </div>
  )
}
