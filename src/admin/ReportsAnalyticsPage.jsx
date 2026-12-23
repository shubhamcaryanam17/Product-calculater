import { useMemo, useState } from 'react'
import { BarChart3, Calculator, FileSpreadsheet, IndianRupee, TrendingUp } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { exportToCSV, formatCurrency, formatShortCurrency } from '../utils/formatters'

const COLORS = ['#f97316', '#0f172a', '#3b82f6', '#10b981', '#64748b']

export default function ReportsAnalyticsPage() {
  const { valuations, categories, settings } = useAppData()
  const { showToast } = useToast()
  const currency = settings.currencySymbol || '₹'
  const [catFilter, setCatFilter] = useState('')

  const scoped = useMemo(
    () => (catFilter ? valuations.filter((v) => v.categoryName === catFilter) : valuations),
    [valuations, catFilter]
  )

  const summary = useMemo(() => {
    const total = scoped.length
    const totalValue = scoped.reduce((s, v) => s + Number(v.avgPrice || 0), 0)
    const avgValue = total ? Math.round(totalValue / total) : 0
    const sellCount = scoped.filter((v) => v.purpose === 'sell').length
    const buyCount = total - sellCount
    return { total, totalValue, avgValue, sellCount, buyCount }
  }, [scoped])

  const categoryBreakdown = useMemo(() => {
    return categories.map((c) => {
      const items = valuations.filter((v) => v.categoryName === c.name)
      const totalValue = items.reduce((s, v) => s + Number(v.avgPrice || 0), 0)
      return {
        name: c.name,
        count: items.length,
        avgValue: items.length ? Math.round(totalValue / items.length) : 0,
        totalValue,
      }
    })
  }, [categories, valuations])

  const conditionData = useMemo(() => {
    const map = { Excellent: 0, 'Very Good': 0, Good: 0, Fair: 0 }
    scoped.forEach((v) => {
      if (map[v.condition] !== undefined) map[v.condition] += 1
    })
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .filter((item) => item.value > 0)
  }, [scoped])

  const purposeCustomerData = useMemo(() => {
    const groups = [
      { name: 'Sell • Indiv.', count: 0 },
      { name: 'Sell • Dealer', count: 0 },
      { name: 'Buy • Indiv.', count: 0 },
      { name: 'Buy • Dealer', count: 0 },
    ]
    scoped.forEach((v) => {
      if (v.purpose === 'sell' && v.customerType === 'individual') groups[0].count += 1
      else if (v.purpose === 'sell' && v.customerType === 'dealer') groups[1].count += 1
      else if (v.purpose === 'buy' && v.customerType === 'individual') groups[2].count += 1
      else groups[3].count += 1
    })
    return groups
  }, [scoped])

  const handleExportSummary = () => {
    exportToCSV(
      categoryBreakdown,
      [
        { key: 'name', label: 'Category' },
        { key: 'count', label: 'Total Valuations' },
        { key: 'avgValue', label: 'Average Estimated Value' },
        { key: 'totalValue', label: 'Cumulative Estimated Value' },
      ],
      `category-analytics-${new Date().toISOString().slice(0, 10)}.csv`
    )
    showToast('Exported category analytics CSV report.', 'success')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        description="Interactive demo valuation analytics computed directly from LocalStorage records."
        actions={
          <>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleExportSummary}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4 text-orange-400" />
              Export Summary CSV
            </button>
          </>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Scoped Valuations" value={summary.total} icon={Calculator} accent="orange" />
        <StatCard label="Average Demo Value" value={formatShortCurrency(summary.avgValue, currency)} icon={IndianRupee} accent="navy" />
        <StatCard label="Cumulative Volume" value={formatShortCurrency(summary.totalValue, currency)} icon={TrendingUp} accent="emerald" />
        <StatCard label="Sell / Buy Split" value={`${summary.sellCount} / ${summary.buyCount}`} icon={BarChart3} accent="blue" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Average Estimated Value by Category</h2>
          <p className="text-xs text-slate-500 mb-4">All categories (estimated demo figures)</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryBreakdown} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis tickFormatter={(v) => formatShortCurrency(v, currency)} tick={{ fontSize: 11, fill: '#64748b' }} width={64} />
                <Tooltip
                  formatter={(v) => [formatCurrency(v, currency), 'Avg Estimate']}
                  contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
                <Bar dataKey="avgValue" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {categoryBreakdown.map((entry, idx) => (
                    <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Condition Distribution</h2>
          <p className="text-xs text-slate-500 mb-4">Selected condition breakdown</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={conditionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {conditionData.map((entry, idx) => (
                    <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Purpose &amp; Customer Type Split</h2>
          <p className="text-xs text-slate-500 mb-4">Volume across Sell/Buy and Individual/Dealer selections</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={purposeCustomerData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f172a" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs overflow-hidden">
          <h2 className="text-base font-bold text-slate-900 mb-3">Category Summary Table</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">Category</th>
                  <th className="px-3 py-2.5 text-center">Count</th>
                  <th className="px-3 py-2.5 text-right">Avg Value</th>
                  <th className="px-4 py-2.5 text-right">Total Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {categoryBreakdown.map((row) => (
                  <tr key={row.name}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{row.name}</td>
                    <td className="px-3 py-2.5 text-center text-slate-700">{row.count}</td>
                    <td className="px-3 py-2.5 text-right text-slate-700">
                      {formatCurrency(row.avgValue, currency)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-bold text-slate-900">
                      {formatCurrency(row.totalValue, currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
