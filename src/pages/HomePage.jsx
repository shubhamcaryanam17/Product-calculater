import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  FileDown,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import ValuationCalculator from '../calculator/ValuationCalculator'
import CategoryIcon from '../components/CategoryIcon'
import DemoNoticeBanner from '../components/DemoNoticeBanner'
import { useAppData } from '../hooks/useAppData'
import { formatCurrency, formatDate } from '../utils/formatters'

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { categories, brands, models, valuations, settings } = useAppData()
  const activeCategories = [...categories]
    .filter((c) => c.active)
    .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
  const selectedSlug = searchParams.get('category') || activeCategories[0]?.slug
  const recentValuations = valuations.slice(0, 5)

  const handleQuickCategory = (slug) => {
    setSearchParams({ category: slug })
    const el = document.getElementById('calculator')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        {/* Subtle architectural grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pt-16 sm:pb-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-800 border border-slate-700 px-3.5 py-1.5 text-xs font-semibold text-orange-300 mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              Smart Demo Valuation Engine • 5 Product Categories
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Check Fair Market Value For Any Product
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Calculate the estimated market value of your products with our smart valuation calculator.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                {brands.length}+ Brands Configured
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                {models.length}+ Models Supported
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                Instant PDF &amp; Print Reports
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Valuation Calculator Overlapping Hero */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-12 z-10">
        <ValuationCalculator
          selectedCategorySlug={selectedSlug}
          onCategoryChange={(slug) => setSearchParams({ category: slug }, { replace: true })}
        />
        <div className="mt-4">
          <DemoNoticeBanner compact text={settings.demoDisclaimer} />
        </div>
      </section>

      {/* Explore the 5 Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Supported Categories
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Instant Valuation Across Five Categories
            </h2>
          </div>
          <Link
            to="/how-it-works"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            See how formulas work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {activeCategories.map((cat) => {
            const catBrandCount = brands.filter((b) => b.categoryId === cat.id).length
            const catModelCount = models.filter((m) => m.categoryId === cat.id).length
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleQuickCategory(cat.slug)}
                className="group text-left bg-white rounded-xl border border-slate-200 p-5 hover:border-orange-400 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors mb-4">
                  <CategoryIcon name={cat.icon} slug={cat.slug} className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{cat.name}</h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {cat.description}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                  <span>{catBrandCount} Brands • {catModelCount} Models</span>
                  <ArrowRight className="h-3.5 w-3.5 text-orange-500 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Why Product Calculater / Trust Highlights */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Built For Transparency
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Structured Pricing Breakdown in Seconds
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: SlidersHorizontal,
                title: 'Configurable Rules',
                desc: 'Admin dashboard controls base pricing, age depreciation, condition multipliers, and category rules.',
              },
              {
                icon: ClipboardCheck,
                title: 'Category-Specific Inputs',
                desc: 'Each product type evaluates tailored factors like mileage, owners, energy rating, screen size, or battery health.',
              },
              {
                icon: FileDown,
                title: 'Downloadable PDF Reports',
                desc: 'Export clean valuation summaries as PDF files or print formatted reports straight from your browser.',
              },
              {
                icon: ShieldCheck,
                title: 'Local Persistence',
                desc: 'Runs cleanly in your browser using React state and LocalStorage — zero backend or database required.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-xl bg-slate-50 border border-slate-200 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600 mb-3.5">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Select Category & Purpose',
              desc: 'Pick Car, Fridge, Washing Machine, TV, or Mobile and toggle between Sell or Buy for Individual or Dealer.',
            },
            {
              step: '02',
              title: 'Enter Specs & Condition',
              desc: 'Choose brand, model, manufacturing year, category-specific specs, and one of the four condition cards.',
            },
            {
              step: '03',
              title: 'Get Instant Report',
              desc: 'Review estimated min/avg/max range, visual depreciation curve, itemized breakdown, and export PDF.',
            },
          ].map((s) => (
            <div key={s.step} className="bg-white rounded-xl border border-slate-200 p-6 relative">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-orange-400 font-display font-extrabold text-sm">
                {s.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Demo Valuations */}
      {recentValuations.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-slate-50/70">
              <div className="flex items-center gap-2.5">
                <BarChart3 className="h-5 w-5 text-orange-500" />
                <div>
                  <h2 className="text-base font-bold text-slate-900">Recent Demo Valuations</h2>
                  <p className="text-xs text-slate-500">Latest estimates stored in your browser history</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-orange-700 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-full self-start sm:self-auto">
                Estimated Demo Values
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3">Product</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Transaction</th>
                    <th className="px-4 py-3">Condition</th>
                    <th className="px-4 py-3">Est. Average</th>
                    <th className="px-6 py-3 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentValuations.map((val) => (
                    <tr key={val.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-3.5 font-semibold text-slate-900">
                        <Link to={`/result/${val.id}`} className="hover:text-orange-600">
                          {val.brandName} {val.modelName} ({val.year})
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">{val.categoryName}</td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            val.purpose === 'sell'
                              ? 'bg-orange-50 text-orange-700'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {val.purpose === 'sell' ? 'Sell' : 'Buy'} •{' '}
                          {val.customerType === 'dealer' ? 'Dealer' : 'Individual'}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">{val.condition}</td>
                      <td className="px-4 py-3.5 font-bold text-slate-900">
                        {formatCurrency(val.avgPrice, settings.currencySymbol)}
                      </td>
                      <td className="px-6 py-3.5 text-right text-slate-500 text-xs whitespace-nowrap">
                        {formatDate(val.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* CTA Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-2xl bg-slate-900 text-white px-6 py-10 sm:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Need help with a product valuation?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300 max-w-xl">
              Submit an enquiry and it will appear immediately in the Admin Dashboard enquiries queue.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600 transition-colors"
            >
              Submit Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
            >
              Open Admin Console
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
