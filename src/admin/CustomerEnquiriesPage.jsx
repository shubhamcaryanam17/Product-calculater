import { useMemo, useState } from 'react'
import { Eye, Mail, Phone, Search, Trash2 } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import Modal, { ConfirmDialog } from '../components/Modal'
import PageHeader from '../components/PageHeader'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { formatDate, formatDateTime } from '../utils/formatters'

const STATUS_BADGES = {
  New: 'bg-orange-50 text-orange-700 border-orange-200',
  'In Progress': 'bg-sky-50 text-sky-700 border-sky-200',
  Resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
}

export default function CustomerEnquiriesPage() {
  const { enquiries, setEnquiries } = useAppData()
  const { showToast } = useToast()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [viewItem, setViewItem] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => {
    return enquiries.filter((e) => {
      if (statusFilter && e.status !== statusFilter) return false
      if (search) {
        const hay = `${e.id} ${e.customerName} ${e.email} ${e.mobile} ${e.category} ${e.message}`.toLowerCase()
        if (!hay.includes(search.toLowerCase())) return false
      }
      return true
    })
  }, [enquiries, search, statusFilter])

  const updateStatus = (id, status) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)))
    if (viewItem?.id === id) setViewItem((prev) => ({ ...prev, status }))
    showToast(`Enquiry status updated to "${status}".`, 'success')
  }

  const handleDelete = (item) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== item.id))
    showToast(`Enquiry ${item.id} deleted.`, 'success')
  }

  return (
    <div>
      <PageHeader
        title="Customer Enquiries"
        description="Review and manage enquiries submitted from the public Contact Us form."
      />

      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search name, email, mobile, category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm sm:w-48 focus:border-orange-500 focus:outline-none"
        >
          <option value="">All Statuses</option>
          <option value="New">New</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        {filtered.length === 0 ? (
          <EmptyState title="No customer enquiries" description="Enquiries submitted via Contact Us will appear here." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900">{item.customerName}</div>
                      <div className="text-[11px] font-mono text-slate-400">{item.id}</div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 space-y-0.5">
                      <div>{item.email}</div>
                      <div>{item.mobile}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 max-w-xs truncate">{item.message}</td>
                    <td className="px-4 py-3.5">
                      <select
                        value={item.status}
                        onChange={(e) => updateStatus(item.id, e.target.value)}
                        className={`rounded-full border px-2.5 py-1 text-xs font-semibold cursor-pointer ${STATUS_BADGES[item.status] || STATUS_BADGES.New}`}
                      >
                        <option value="New">New</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewItem(item)}
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                          title="View Enquiry"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                          title="Delete Enquiry"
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

      <Modal
        isOpen={Boolean(viewItem)}
        onClose={() => setViewItem(null)}
        title={viewItem ? `Enquiry from ${viewItem.customerName}` : 'Enquiry Details'}
        subtitle={viewItem ? `${viewItem.id} • ${formatDateTime(viewItem.createdAt)}` : ''}
      >
        {viewItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-orange-500" />
                <span className="truncate font-medium text-slate-800">{viewItem.email}</span>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-orange-500" />
                <span className="font-medium text-slate-800">{viewItem.mobile}</span>
              </div>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                Product Category
              </div>
              <span className="inline-flex rounded-full bg-orange-50 text-orange-700 border border-orange-200 px-3 py-1 text-xs font-semibold">
                {viewItem.category}
              </span>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Message</div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {viewItem.message}
              </div>
            </div>
            <div className="pt-2 flex items-center justify-between border-t border-slate-100">
              <label className="text-xs font-semibold text-slate-600">Status:</label>
              <select
                value={viewItem.status}
                onChange={(e) => updateStatus(viewItem.id, e.target.value)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold cursor-pointer ${STATUS_BADGES[viewItem.status] || STATUS_BADGES.New}`}
              >
                <option value="New">New</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
        title="Delete Enquiry"
        message={`Delete enquiry from "${deleteTarget?.customerName}"?`}
      />
    </div>
  )
}
