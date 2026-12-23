import { useState } from 'react'
import { Edit2, Plus, Power, Trash2 } from 'lucide-react'
import { FormField, inputClass } from '../calculator/FormField'
import CategoryIcon from '../components/CategoryIcon'
import EmptyState from '../components/EmptyState'
import Modal, { ConfirmDialog } from '../components/Modal'
import PageHeader from '../components/PageHeader'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { generateId, slugify } from '../utils/formatters'

const ICON_CHOICES = ['Car', 'Refrigerator', 'WashingMachine', 'Tv', 'Smartphone', 'Package']

export default function ManageCategoriesPage() {
  const { categories, setCategories, brands, models } = useAppData()
  const { showToast } = useToast()

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState({ name: '', icon: 'Package', description: '', active: true })
  const [error, setError] = useState('')

  const openAdd = () => {
    setEditing(null)
    setForm({ name: '', icon: 'Package', description: '', active: true })
    setError('')
    setModalOpen(true)
  }

  const openEdit = (cat) => {
    setEditing(cat)
    setForm({
      name: cat.name,
      icon: cat.icon || 'Package',
      description: cat.description || '',
      active: Boolean(cat.active),
    })
    setError('')
    setModalOpen(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('Category name is required.')
      return
    }
    if (editing) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editing.id
            ? {
                ...c,
                name: form.name.trim(),
                icon: form.icon,
                description: form.description.trim(),
                active: form.active,
              }
            : c
        )
      )
      showToast(`Category "${form.name.trim()}" updated.`, 'success')
    } else {
      const slug = slugify(form.name)
      const newCat = {
        id: generateId('cat').toLowerCase(),
        name: form.name.trim(),
        slug,
        icon: form.icon,
        description: form.description.trim(),
        active: form.active,
        sortOrder: categories.length + 1,
      }
      setCategories((prev) => [...prev, newCat])
      showToast(`Category "${newCat.name}" added.`, 'success')
    }
    setModalOpen(false)
  }

  const toggleActive = (cat) => {
    setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, active: !c.active } : c)))
    showToast(`${cat.name} ${cat.active ? 'deactivated' : 'activated'}.`, 'info')
  }

  const handleDelete = (cat) => {
    setCategories((prev) => prev.filter((c) => c.id !== cat.id))
    showToast(`Category "${cat.name}" deleted.`, 'success')
  }

  return (
    <div>
      <PageHeader
        title="Manage Categories"
        description="Add, edit, delete, or activate/deactivate categories shown in the public calculator tabs."
        actions={
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Category
          </button>
        }
      />

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        {categories.length === 0 ? (
          <EmptyState title="No categories yet" description="Add your first product category to get started." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3">Category</th>
                  <th className="px-4 py-3">Description</th>
                  <th className="px-4 py-3 text-center">Brands</th>
                  <th className="px-4 py-3 text-center">Models</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {categories.map((cat) => {
                  const brandCount = brands.filter((b) => b.categoryId === cat.id).length
                  const modelCount = models.filter((m) => m.categoryId === cat.id).length
                  return (
                    <tr key={cat.id} className="hover:bg-slate-50">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-orange-400">
                            <CategoryIcon name={cat.icon} slug={cat.slug} className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900">{cat.name}</div>
                            <div className="text-[11px] font-mono text-slate-400">{cat.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 max-w-xs truncate">
                        {cat.description || '—'}
                      </td>
                      <td className="px-4 py-3.5 text-center font-semibold text-slate-700">{brandCount}</td>
                      <td className="px-4 py-3.5 text-center font-semibold text-slate-700">{modelCount}</td>
                      <td className="px-4 py-3.5 text-center">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            cat.active
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-500 border border-slate-200'
                          }`}
                        >
                          {cat.active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleActive(cat)}
                            title={cat.active ? 'Deactivate' : 'Activate'}
                            className={`p-2 rounded-lg border cursor-pointer transition-colors ${
                              cat.active
                                ? 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'
                                : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            }`}
                          >
                            <Power className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEdit(cat)}
                            title="Edit Category"
                            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(cat)}
                            title="Delete Category"
                            className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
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

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Category' : 'Add Category'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Category Name" required error={error}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => {
                setForm((p) => ({ ...p, name: e.target.value }))
                setError('')
              }}
              placeholder="e.g. Car"
              className={inputClass(error)}
            />
          </FormField>
          <FormField label="Icon">
            <select
              value={form.icon}
              onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
              className={inputClass()}
            >
              {ICON_CHOICES.map((ic) => (
                <option key={ic} value={ic}>
                  {ic}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="Description">
            <textarea
              rows="3"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Short description shown on homepage category card"
              className={inputClass()}
            />
          </FormField>
          <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm((p) => ({ ...p, active: e.target.checked }))}
              className="h-4 w-4 accent-orange-500"
            />
            Active (visible on public calculator)
          </label>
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
              {editing ? 'Update Category' : 'Add Category'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
        title="Delete Category"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? Associated brands and models will remain stored unless removed separately.`}
      />
    </div>
  )
}
