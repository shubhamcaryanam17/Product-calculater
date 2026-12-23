import { useMemo } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Calculator,
  CheckCircle2,
  Download,
  MessageSquare,
  Printer,
  TrendingDown,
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
import CategoryIcon from '../components/CategoryIcon'
import DemoNoticeBanner from '../components/DemoNoticeBanner'
import Logo from '../components/Logo'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { formatCurrency, formatDateTime, formatShortCurrency } from '../utils/formatters'
import { downloadValuationPdf } from '../utils/pdfGenerator'
import { buildDepreciationProjection } from '../utils/valuationEngine'

export default function ResultPage() {
  const { id } = useParams()
  const location = useLocation()
  const { showToast } = useToast()
  const { valuations, depreciationRules, settings } = useAppData()

  const valuation = useMemo(() => {
    const fromState = location.state?.valuation
    if (fromState && (!id || fromState.id === id)) return fromState
    return valuations.find((v) => v.id === id) || null
  }, [id, location.state, valuations])

  const projection = useMemo(
    () => (valuation ? buildDepreciationProjection(valuation, depreciationRules) : []),
    [valuation, depreciationRules]
  )

  if (!valuation) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-2xl border border-slate-200 p-10 shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900">Valuation Report Not Found</h1>
          <p className="mt-2 text-sm text-slate-600">
            This report ID does not exist in your browser’s LocalStorage valuation history.
          </p>
          <Link
            to="/#calculator"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-600"
          >
            <Calculator className="h-4 w-4" />
            Calculate Product Value
          </Link>
        </div>
      </div>
    )
  }

  const currency = settings.currencySymbol || '₹'
  const purposeLabel = `${valuation.purpose === 'sell' ? 'Sell' : 'Buy'} ${
    valuation.purpose === 'sell' ? 'to' : 'from'
  } ${valuation.customerType === 'dealer' ? 'Dealer' : 'Individual'}`

  const rangeChartData = [
    { label: 'Estimated Min', value: valuation.minPrice, fill: '#64748b' },
    { label: 'Estimated Avg', value: valuation.avgPrice, fill: '#f97316' },
    { label: 'Estimated Max', value: valuation.maxPrice, fill: '#0f172a' },
  ]

  const specEntries = Object.entries(valuation.specs || {}).filter(
    ([, v]) => v !== undefined && v !== null && String(v).trim() !== ''
  )

  const handleDownloadPdf = () => {
    downloadValuationPdf(valuation, settings)
    showToast(`Downloaded PDF report: ${valuation.id}.pdf`, 'success')
  }

  const handlePrint = () => {
    const prevTitle = document.title
    document.title = `${valuation.id}-${valuation.modelName}-Valuation-Report`
    window.print()
    setTimeout(() => {
      document.title = prevTitle
    }, 300)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 no-print">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Homepage
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4 text-orange-400" />
            Download PDF
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print Report
          </button>
          <Link
            to="/#calculator"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600 transition-colors"
          >
            <Calculator className="h-4 w-4" />
            Calculate Another Product
          </Link>
        </div>
      </div>

      {/* Printable Report Header */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm print-shadow-none print-border">
        <div className="bg-slate-900 text-white px-6 py-6 sm:px-8 border-b-4 border-orange-500">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="hidden print:block mb-3">
                <Logo variant="light" size="sm" />
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/20 border border-orange-400/30 px-3 py-1 text-xs font-semibold text-orange-300 mb-2.5">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Estimated Demo Valuation Report
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {valuation.brandName} {valuation.modelName} ({valuation.year})
              </h1>
              <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CategoryIcon slug={valuation.categorySlug || valuation.categoryName?.toLowerCase()} className="h-4 w-4 text-orange-400" />
                  {valuation.categoryName}
                </span>
                <span>•</span>
                <span>{purposeLabel}</span>
                <span>•</span>
                <span>Condition: {valuation.condition}</span>
              </div>
            </div>
            <div className="sm:text-right text-xs text-slate-300 space-y-1">
              <div className="font-mono text-sm font-bold text-white">{valuation.id}</div>
              <div>{formatDateTime(valuation.createdAt)}</div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          <DemoNoticeBanner text={settings.demoDisclaimer} />

          {/* Price Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print-break-inside-avoid">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Estimated Minimum Price
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
                {formatCurrency(valuation.minPrice, currency)}
              </p>
              <p className="mt-1 text-xs text-slate-500">Conservative demo floor</p>
            </div>

            <div className="rounded-xl border-2 border-orange-500 bg-orange-50 p-5 text-center shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
                Estimated Average Price
              </p>
              <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-orange-600">
                {formatCurrency(valuation.avgPrice, currency)}
              </p>
              <p className="mt-1 text-xs font-medium text-orange-800">
                Fair market demo estimate ({purposeLabel})
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Estimated Maximum Price
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
                {formatCurrency(valuation.maxPrice, currency)}
              </p>
              <p className="mt-1 text-xs text-slate-500">Upper demo ceiling</p>
            </div>
          </div>

          {/* Product Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 print-break-inside-avoid">
            {[
              { label: 'Category', value: valuation.categoryName },
              { label: 'Brand', value: valuation.brandName },
              { label: 'Model', value: valuation.modelName },
              { label: 'Year', value: valuation.year },
              { label: 'Condition', value: valuation.condition },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {item.label}
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5 truncate">{item.value}</div>
              </div>
            ))}
          </div>

          {/* Specs Pills */}
          {specEntries.length > 0 && (
            <div className="print-break-inside-avoid">
              <h2 className="text-sm font-bold text-slate-900 mb-3">Selected Specifications</h2>
              <div className="flex flex-wrap gap-2">
                {specEntries.map(([k, v]) => {
                  const prettyKey = k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())
                  return (
                    <span
                      key={k}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs"
                    >
                      <span className="font-semibold text-slate-500">{prettyKey}:</span>
                      <span className="font-bold text-slate-900">
                        {typeof v === 'number' && k === 'kmDriven' ? `${v.toLocaleString('en-IN')} km` : String(v)}
                      </span>
                    </span>
                  )
                })}
              </div>
            </div>
          )}

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 print-break-inside-avoid">
            <div className="rounded-xl border border-slate-200 p-5">
              <h2 className="text-sm font-bold text-slate-900 mb-1">Price Range Comparison</h2>
              <p className="text-xs text-slate-500 mb-4">Estimated minimum, average, and maximum demo values</p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rangeChartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis
                      tickFormatter={(v) => formatShortCurrency(v, currency)}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      width={64}
                    />
                    <Tooltip
                      formatter={(val) => [formatCurrency(val, currency), 'Estimated Price']}
                      contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={56}>
                      {rangeChartData.map((entry) => (
                        <Cell key={entry.label} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-5">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                <TrendingDown className="h-4 w-4 text-orange-500" />
                5-Year Projected Depreciation (Demo)
              </h2>
              <p className="text-xs text-slate-500 mb-4">Indicative future estimate based on configured age schedule</p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={projection} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis
                      tickFormatter={(v) => formatShortCurrency(v, currency)}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      width={64}
                    />
                    <Tooltip
                      formatter={(val) => [formatCurrency(val, currency), 'Projected Value']}
                      contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#f97316"
                      strokeWidth={2.5}
                      fill="#ffedd5"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Formula Breakdown Table */}
          <div className="print-break-inside-avoid">
            <h2 className="text-sm font-bold text-slate-900 mb-3">Formula Breakdown (Demo Calculation)</h2>
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-3 text-left">Adjustment Factor</th>
                    <th className="px-4 py-3 text-right">Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(valuation.breakdown || []).map((row, i) => (
                    <tr key={`${row.label}-${i}`}>
                      <td className="px-4 py-3 text-slate-700 font-medium">{row.label}</td>
                      <td
                        className={`px-4 py-3 text-right font-bold whitespace-nowrap ${
                          row.type === 'base'
                            ? 'text-slate-900'
                            : row.value >= 0
                              ? 'text-emerald-600'
                              : 'text-red-600'
                        }`}
                      >
                        {row.type === 'base'
                          ? formatCurrency(row.value, currency)
                          : `${row.value >= 0 ? '+' : ''}${formatCurrency(row.value, currency)}`}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-900 text-white">
                    <td className="px-4 py-3.5 font-bold">Final Estimated Average Price (Demo)</td>
                    <td className="px-4 py-3.5 text-right font-extrabold text-orange-400">
                      {formatCurrency(valuation.avgPrice, currency)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 no-print">
            <p className="text-xs text-slate-500">
              Saved automatically to Valuation History ({valuation.id}).
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Ask About This Estimate
              </Link>
              <Link
                to="/#calculator"
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-white hover:bg-orange-600"
              >
                <Calculator className="h-3.5 w-3.5" />
                Calculate Another Product
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
