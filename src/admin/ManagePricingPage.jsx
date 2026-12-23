import { useMemo, useState } from 'react'
import { Edit2, Plus, Search, Trash2 } from 'lucide-react'
import { FormField, inputClass } from '../calculator/FormField'
import EmptyState from '../components/EmptyState'
import Modal, { ConfirmDialog } from '../components/Modal'
import PageHeader from '../components/PageHeader'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { formatCurrency, generateId } from '../utils/formatters'

export default function ManagePricingPage() {
  const { categories, brands, models, pricing, setPricing, settings } = useAppData()
  const { showToast } = useToast()
  const currency = settings.currencySymbol || '₹'

  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState({
    categoryId: categories[0]?.id || '',
    brandId: '',
    modelId: '',
    basePrice: '',
    minFloor: '',
    maxCap: '',
    individualMultiplier: 1.0,
    dealerMultiplier: 0.86,
  })
  const [errors, setErrors] = useState({})

  const catName = (id) => categories.find((c) => c.id === id)?.name || '—'
  const brandName = (id) => brands.find((b) => b.id === id)?.name || '—'
  const modelName = (id) => models.find((m) => m.id === id)?.name || '—'

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return pricing.filter((p) => {
      if (catFilter && p.categoryId !== catFilter) return false
      if (q) {
        const bName = brands.find((b) => b.id === p.brandId)?.name || ''
        const mName = models.find((m) => m.id === p.modelId)?.name || ''
        if (!`${bName} ${mName}`.toLowerCase().includes(q)) return false
      }
      return true
    })
  }, [pricing, search, catFilter, brands, models])

  const formBrands = brands.filter((b) => b.categoryId === form.categoryId)
  const formModels = models.filter((m) => m.brandId === form.brandId)

  const openAdd = () => {
    setEditing(null)
    setForm({
      categoryId: catFilter || categories[0]?.id || '',
      brandId: '',
      modelId: '',
      basePrice: '',
      minFloor: '',
      maxCap: '',
      individualMultiplier: 1.0,
      dealerMultiplier: 0.86,
    })
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (p) => {
    setEditing(p)
    setForm({
      categoryId: p.categoryId,
      brandId: p.brandId,
      modelId: p.modelId,
      basePrice: p.basePrice,
      minFloor: p.minFloor,
      maxCap: p.maxCap,
      individualMultiplier: p.individualMultiplier ?? 1.0,
      dealerMultiplier: p.dealerMultiplier ?? 0.86,
    })
    setErrors({})
    setModalOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.categoryId) errs.categoryId = 'Select a category.'
    if (!form.brandId) errs.brandId = 'Select a brand.'
    if (!form.modelId) errs.modelId = 'Select a model.'
    if (!form.basePrice || Number(form.basePrice) <= 0) errs.basePrice = 'Enter valid base price.'
    if (form.minFloor === '' || Number(form.minFloor) < 0) errs.minFloor = 'Enter valid minimum price.'
    if (!form.maxCap || Number(form.maxCap) <= Number(form.minFloor)) errs.maxCap = 'Max must exceed minimum.'
    if (Object.keys(errs).length) return setErrors(errs)

    const payload = {
      categoryId: form.categoryId,
      brandId: form.brandId,
      modelId: form.modelId,
      basePrice: Number(form.basePrice),
      minFloor: Number(form.minFloor),
      maxCap: Number(form.maxCap),
      individualMultiplier: Number(form.individualMultiplier),
      dealerMultiplier: Number(form.dealerMultiplier),
    }

    if (editing) {
      setPricing((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...payload } : p)))
      showToast('Pricing rule updated.', 'success')
    } else {
      const exists = pricing.find((p) => p.modelId === payload.modelId)
      if (exists) {
        setPricing((prev) => prev.map((p) => (p.id === exists.id ? { ...p, ...payload } : p)))
        showToast('Existing model pricing updated.', 'info')
      } else {
        setPricing((prev) => [{ id: generateId('prc').toLowerCase(), ...payload }, ...prev])
        showToast('New base pricing added.', 'success')
      }
    }
    setModalOpen(false)
  }

  const handleDelete = (p) => {
    setPricing((prev) => prev.filter((item) => item.id !== p.id))
    showToast('Pricing rule deleted.', 'success')
  }

  return (
    <div>
      <PageHeader
        title="Manage Pricing"
        description="Set base reference prices, min/max guardrails, and Individual vs Dealer multipliers."
        actions={
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Base Price
          </button>
        }
      />

      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search brand or model..."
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
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        {filtered.length === 0 ? (
          <EmptyState title="No pricing records found" description="Add base pricing for your models." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3">Brand / Model</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3 text-right">Base Price</th>
                  <th className="px-4 py-3 text-right">Min Floor</th>
                  <th className="px-4 py-3 text-right">Max Cap</th>
                  <th className="px-4 py-3 text-center">Indiv. ×</th>
                  <th className="px-4 py-3 text-center">Dealer ×</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3.5 font-bold text-slate-900">
                      {brandName(p.brandId)} {modelName(p.modelId)}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{catName(p.categoryId)}</td>
                    <td className="px-4 py-3.5 text-right font-extrabold text-slate-900">
                      {formatCurrency(p.basePrice, currency)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-slate-600">
                      {formatCurrency(p.minFloor, currency)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-slate-600">
                      {formatCurrency(p.maxCap, currency)}
                    </td>
                    <td className="px-4 py-3.5 text-center font-semibold text-emerald-700">
                      {Number(p.individualMultiplier ?? 1).toFixed(2)}×
                    </td>
                    <td className="px-4 py-3.5 text-center font-semibold text-orange-700">
                      {Number(p.dealerMultiplier ?? 0.86).toFixed(2)}×
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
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

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Pricing' : 'Add Base Price'} maxWidth="max-w-xl">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField label="Category" required error={errors.categoryId}>
              <select
                value={form.categoryId}
                onChange={(e) => setForm((p) => ({ ...p, categoryId: e.target.value, brandId: '', modelId: '' }))}
                className={inputClass(errors.categoryId)}
              >
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </FormField>
            <FormField label="Brand" required error={errors.brandId}>
              <select
                value={form.brandId}
                onChange={(e) => setForm((p) => ({ ...p, brandId: e.target.value, modelId: '' }))}
                className={inputClass(errors.brandId)}
              >
                <option value="">Select</option>
                {formBrands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </FormField>
            <FormField label="Model" required error={errors.modelId}>
              <select
                value={form.modelId}
                onChange={(e) => setForm((p) => ({ ...p, modelId: e.target.value }))}
                className={inputClass(errors.modelId)}
              >
                <option value="">Select</option>
                {formModels.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField label={`Base Price (${currency})`} required error={errors.basePrice}>
              <input
                type="number"
                value={form.basePrice}
                onChange={(e) => setForm((p) => ({ ...p, basePrice: e.target.value }))}
                className={inputClass(errors.basePrice)}
              />
            </FormField>
            <FormField label={`Minimum Price (${currency})`} required error={errors.minFloor}>
              <input
                type="number"
                value={form.minFloor}
                onChange={(e) => setForm((p) => ({ ...p, minFloor: e.target.value }))}
                className={inputClass(errors.minFloor)}
              />
            </FormField>
            <FormField label={`Maximum Price (${currency})`} required error={errors.maxCap}>
              <input
                type="number"
                value={form.maxCap}
                onChange={(e) => setForm((p) => ({ ...p, maxCap: e.target.value }))}
                className={inputClass(errors.maxCap)}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Individual Pricing Multiplier" hint="1.00 = 100% of fair value">
              <input
                type="number"
                step="0.01"
                min="0.5"
                max="1.5"
                value={form.individualMultiplier}
                onChange={(e) => setForm((p) => ({ ...p, individualMultiplier: e.target.value }))}
                className={inputClass()}
              />
            </FormField>
            <FormField label="Dealer Pricing Multiplier" hint="e.g. 0.86 = 14% dealer margin">
              <input
                type="number"
                step="0.01"
                min="0.5"
                max="1.5"
                value={form.dealerMultiplier}
                onChange={(e) => setForm((p) => ({ ...p, dealerMultiplier: e.target.value }))}
                className={inputClass()}
              />
            </FormField>
          </div>

          <div className="pt-3 flex justify-end gap-2.5 border-t border-slate-100">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-orange-500 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer">
              {editing ? 'Update Pricing' : 'Save Pricing'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
        title="Delete Pricing Rule"
        message="Delete this model's pricing rule? Calculations will fall back to category average."
      />
    </div>
  )
}
