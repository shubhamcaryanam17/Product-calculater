import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Boxes,
  Calculator,
  Calendar,
  CalendarDays,
  Layers,
  Package,
  Tag,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import { useAppData } from '../hooks/useAppData'
import { formatCurrency, formatDate, isSameDay, isSameMonth } from '../utils/formatters'

const BAR_COLORS = ['#f97316', '#0f172a', '#334155', '#fb923c', '#64748b']

export default function DashboardOverviewPage() {
  const { categories, brands, products, models, valuations, enquiries, settings } = useAppData()
  const currency = settings.currencySymbol || '₹'

  const stats = useMemo(() => {
    const todayCount = valuations.filter((v) => isSameDay(v.createdAt)).length
    const monthCount = valuations.filter((v) => isSameMonth(v.createdAt)).length
    return {
      totalCategories: categories.length,
      totalBrands: brands.length,
      totalProducts: products.length,
      totalModels: models.length,
      totalValuations: valuations.length,
      todayValuations: todayCount,
      monthlyValuations: monthCount,
      openEnquiries: enquiries.filter((e) => e.status !== 'Resolved').length,
    }
  }, [categories, brands, products, models, valuations, enquiries])

  // Trend chart: last 7 days + older bucket or grouped by recent dates
  const trendData = useMemo(() => {
    const buckets = new Map()
    const today = new Date()
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(today.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      buckets.set(key, {
        date: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
        count: 0,
        totalValue: 0,
      })
    }
    valuations.forEach((v) => {
      const key = new Date(v.createdAt).toISOString().slice(0, 10)
      if (buckets.has(key)) {
        const entry = buckets.get(key)
        entry.count += 1
        entry.totalValue += Number(v.avgPrice || 0)
      }
    })
    return Array.from(buckets.values())
  }, [valuations])

  const categoryChartData = useMemo(() => {
    return categories.map((c) => {
      const list = valuations.filter((v) => v.categoryId === c.id || v.categoryName === c.name)
      return {
        name: c.name,
        count: list.length,
        avgValue: list.length ? Math.round(list.reduce((s, v) => s + Number(v.avgPrice || 0), 0) / list.length) : 0,
      }
    })
  }, [categories, valuations])

  const recentValuations = valuations.slice(0, 6)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard Overview"
        description="Live summary of your LocalStorage-powered catalog, valuations, and customer enquiries."
        actions={
          <Link
            to="/admin/reports"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            View Reports &amp; Analytics <ArrowRight className="h-3.5 w-3.5 text-orange-400" />
          </Link>
        }
      />

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Categories" value={stats.totalCategories} icon={Layers} accent="navy" helper={`${categories.filter((c) => c.active).length} active`} />
        <StatCard label="Total Brands" value={stats.totalBrands} icon={Tag} accent="navy" />
        <StatCard label="Total Products" value={stats.totalProducts} icon={Package} accent="blue" />
        <StatCard label="Total Models" value={stats.totalModels} icon={Boxes} accent="navy" />
        <StatCard label="Total Valuations" value={stats.totalValuations} icon={Calculator} accent="orange" helper="Stored in LocalStorage" />
        <StatCard label="Today's Valuations" value={stats.todayValuations} icon={CalendarDays} accent="emerald" />
        <StatCard label="Monthly Valuations" value={stats.monthlyValuations} icon={Calendar} accent="amber" />
        <StatCard label="Open Enquiries" value={stats.openEnquiries} icon={Layers} accent="orange" helper={`${enquiries.length} total submitted`} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">Valuation Analytics (Last 7 Days)</h2>
            <p className="text-xs text-slate-500">Number of demo valuation reports generated daily</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                  formatter={(v) => [v, 'Valuations']}
                />
                <Area type="monotone" dataKey="count" stroke="#f97316" strokeWidth={2.5} fill="#ffedd5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">Category-wise Valuations</h2>
            <p className="text-xs text-slate-500">Distribution across all product categories</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                  formatter={(v) => [v, 'Valuations']}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={44}>
                  {categoryChartData.map((entry, idx) => (
                    <Cell key={entry.name} fill={BAR_COLORS[idx % BAR_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Valuations Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent Valuations</h2>
            <p className="text-xs text-slate-500">Latest calculated estimates across all categories</p>
          </div>
          <Link to="/admin/valuations" className="text-xs font-semibold text-orange-600 hover:text-orange-700">
            View All ({valuations.length})
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3">Valuation ID</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Brand / Model</th>
                <th className="px-4 py-3">Purpose</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Est. Value</th>
                <th className="px-6 py-3 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentValuations.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50">
                  <td className="px-6 py-3 font-mono text-xs font-semibold text-slate-700">{v.id}</td>
                  <td className="px-4 py-3 text-slate-600">{v.categoryName}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {v.brandName} {v.modelName}
                  </td>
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
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {formatCurrency(v.avgPrice, currency)}
                  </td>
                  <td className="px-6 py-3 text-right text-xs text-slate-500 whitespace-nowrap">
                    {formatDate(v.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
