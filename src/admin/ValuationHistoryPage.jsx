import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, ExternalLink, Eye, FileSpreadsheet, Search, Trash2 } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import Modal, { ConfirmDialog } from '../components/Modal'
import PageHeader from '../components/PageHeader'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { exportToCSV, formatCurrency, formatDate, formatDateTime } from '../utils/formatters'
import { downloadValuationPdf } from '../utils/pdfGenerator'

export default function ValuationHistoryPage() {
  const { valuations, setValuations, categories, settings } = useAppData()
  const { showToast } = useToast()
  const currency = settings.currencySymbol || '₹'

  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [viewRecord, setViewRecord] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => {
    return valuations.filter((v) => {
      if (catFilter && v.categoryName !== catFilter) return false
      if (search) {
        const hay = `${v.id} ${v.brandName} ${v.modelName} ${v.categoryName} ${v.purpose} ${v.customerType}`.toLowerCase()
        if (!hay.includes(search.toLowerCase())) return false
      }
      if (dateFrom) {
        const fromTime = new Date(dateFrom + 'T00:00:00').getTime()
        if (new Date(v.createdAt).getTime() < fromTime) return false
      }
      if (dateTo) {
        const toTime = new Date(dateTo + 'T23:59:59').getTime()
        if (new Date(v.createdAt).getTime() > toTime) return false
      }
      return true
    })
  }, [valuations, search, catFilter, dateFrom, dateTo])

  const handleExportCSV = () => {
    const rows = filtered.map((v) => ({
      id: v.id,
      category: v.categoryName,
      brand: v.brandName,
      model: v.modelName,
      year: v.year,
      purpose: v.purpose,
      customerType: v.customerType,
      condition: v.condition,
      minPrice: v.minPrice,
      avgPrice: v.avgPrice,
      maxPrice: v.maxPrice,
      date: formatDate(v.createdAt),
    }))
    exportToCSV(
      rows,
      [
        { key: 'id', label: 'Valuation ID' },
        { key: 'category', label: 'Category' },
        { key: 'brand', label: 'Brand' },
        { key: 'model', label: 'Model' },
        { key: 'year', label: 'Year' },
        { key: 'purpose', label: 'Purpose' },
        { key: 'customerType', label: 'Customer Type' },
        { key: 'condition', label: 'Condition' },
        { key: 'minPrice', label: 'Est Min' },
        { key: 'avgPrice', label: 'Est Avg' },
        { key: 'maxPrice', label: 'Est Max' },
        { key: 'date', label: 'Date' },
      ],
      `valuation-history-${new Date().toISOString().slice(0, 10)}.csv`
    )
    showToast(`Exported ${rows.length} valuation records to CSV.`, 'success')
  }

  const handlePdf = (v) => {
    downloadValuationPdf(v, settings)
    showToast(`Downloaded ${v.id}.pdf`, 'success')
  }

  const handleDelete = (v) => {
    setValuations((prev) => prev.filter((item) => item.id !== v.id))
    showToast(`Deleted record ${v.id}.`, 'success')
  }

  return (
    <div>
      <PageHeader
        title="Valuation History"
        description="Search, filter, inspect, export CSV/PDF, or delete stored valuation records."
        actions={
          <button
            type="button"
            onClick={handleExportCSV}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
          >
            <FileSpreadsheet className="h-4 w-4 text-orange-400" />
            Export CSV ({filtered.length})
          </button>
        }
      />

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search ID, brand, model..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
        <input
          type="date"
          aria-label="From date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
        />
        <input
          type="date"
          aria-label="To date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        {filtered.length === 0 ? (
          <EmptyState title="No matching valuations" description="Try clearing filters or generate a valuation on the homepage." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Valuation ID</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3">Model</th>
                  <th className="px-4 py-3">Purpose</th>
                  <th className="px-4 py-3">Customer Type</th>
                  <th className="px-4 py-3 text-right">Estimated Value</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-mono text-xs font-bold text-slate-700 whitespace-nowrap">{v.id}</td>
                    <td className="px-4 py-3 text-slate-600">{v.categoryName}</td>
                    <td className="px-4 py-3 font-semibold text-slate-900">{v.brandName}</td>
                    <td className="px-4 py-3 text-slate-700">{v.modelName}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${
                          v.purpose === 'sell' ? 'bg-orange-50 text-orange-700' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {v.purpose}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 capitalize">{v.customerType}</td>
                    <td className="px-4 py-3 text-right font-extrabold text-slate-900 whitespace-nowrap">
                      {formatCurrency(v.avgPrice, currency)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{formatDate(v.createdAt)}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setViewRecord(v)}
                          title="View Details"
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePdf(v)}
                          title="Download PDF"
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(v)}
                          title="Delete Record"
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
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

      {/* View Details Modal */}
      <Modal
        isOpen={Boolean(viewRecord)}
        onClose={() => setViewRecord(null)}
        title={`Valuation Details — ${viewRecord?.id || ''}`}
        subtitle={viewRecord ? formatDateTime(viewRecord.createdAt) : ''}
        maxWidth="max-w-xl"
      >
        {viewRecord && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-[11px] font-semibold uppercase text-slate-500">Min</div>
                <div className="text-base font-extrabold text-slate-900 mt-0.5">
                  {formatCurrency(viewRecord.minPrice, currency)}
                </div>
              </div>
              <div className="rounded-xl bg-orange-50 border border-orange-300 p-3">
                <div className="text-[11px] font-semibold uppercase text-orange-700">Average</div>
                <div className="text-base font-extrabold text-orange-600 mt-0.5">
                  {formatCurrency(viewRecord.avgPrice, currency)}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-[11px] font-semibold uppercase text-slate-500">Max</div>
                <div className="text-base font-extrabold text-slate-900 mt-0.5">
                  {formatCurrency(viewRecord.maxPrice, currency)}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 text-sm">
              {[
                ['Category', viewRecord.categoryName],
                ['Brand / Model', `${viewRecord.brandName} ${viewRecord.modelName}`],
                ['Year', viewRecord.year],
                ['Condition', viewRecord.condition],
                ['Purpose / Customer', `${viewRecord.purpose} / ${viewRecord.customerType}`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between px-4 py-2.5">
                  <span className="text-slate-500">{k}</span>
                  <span className="font-semibold text-slate-900 capitalize">{v}</span>
                </div>
              ))}
            </div>

            {viewRecord.specs && Object.keys(viewRecord.specs).length > 0 && (
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Specs</div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(viewRecord.specs).map(([k, v]) => (
                    <span key={k} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {k}: <strong>{String(v)}</strong>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-3 flex flex-wrap justify-between gap-2 border-t border-slate-100">
              <Link
                to={`/result/${viewRecord.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Open Full Report Page
              </Link>
              <button
                type="button"
                onClick={() => handlePdf(viewRecord)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-orange-400" /> Download PDF
              </button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
        title="Delete Valuation Record"
        message={`Delete valuation record "${deleteTarget?.id}" from LocalStorage?`}
      />
    </div>
  )
}
