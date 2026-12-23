import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Database, LayoutDashboard, ShieldCheck, Target } from 'lucide-react'
import { useAppData } from '../hooks/useAppData'

export default function AboutPage() {
  const { settings, categories, brands, models } = useAppData()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-orange-600">About Us</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Making Fair Value Estimation Simple &amp; Transparent
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            <strong>{settings.brandName}</strong> is an original, frontend-powered product valuation platform inspired by modern appraisal tools. It enables buyers, sellers, and evaluators to calculate structured demo valuations across five essential categories: Car, Fridge, Washing Machine, TV, and Mobile.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every dropdown, price rule, depreciation curve, valuation record, and customer enquiry runs locally using React state and browser LocalStorage — making it fast, portable, and ready to explore with zero backend dependencies.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/#calculator"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-600 transition-colors"
            >
              Launch Calculator <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Contact Team
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {[
            { label: 'Core Categories', value: categories.length },
            { label: 'Configured Brands', value: brands.length },
            { label: 'Supported Models', value: models.length },
            { label: 'Client-Side Speed', value: 'Instant' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-xs">
              <div className="text-3xl font-extrabold text-slate-900">{stat.value}</div>
              <div className="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Target,
            title: 'Focused on Five Categories',
            desc: 'Instead of cluttered catalogs, we specialize in Car, Fridge, Washing Machine, TV, and Mobile with tailored valuation fields for each.',
          },
          {
            icon: LayoutDashboard,
            title: 'Complete Admin Control',
            desc: 'Administrators can manage categories, brands, products, models, variants, pricing floors/caps, depreciation rules, and enquiries.',
          },
          {
            icon: Database,
            title: 'Frontend-Only Architecture',
            desc: 'Engineered with React, Vite, Tailwind CSS, Lucide Icons, Recharts, and LocalStorage for clean demonstration and rapid prototyping.',
          },
        ].map((card) => {
          const Icon = card.icon
          return (
            <div key={card.title} className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-orange-400 mb-4">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{card.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{card.desc}</p>
            </div>
          )
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-900 text-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/20 text-orange-400">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold">Important Demonstration Notice</h3>
            <p className="mt-1 text-sm text-slate-300 max-w-2xl leading-relaxed">
              This project produces estimated demo valuations for UI/UX and workflow demonstration only. It does not connect to live pricing feeds, vehicle registries, or external databases, and frontend-only admin login is not intended for production security.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 shrink-0">
          <CheckCircle2 className="h-4 w-4" />
          100% Transparent Demo
        </div>
      </div>
    </div>
  )
}
