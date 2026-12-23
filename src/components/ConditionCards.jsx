import { Award, Check, ShieldCheck, Sparkles, ThumbsUp } from 'lucide-react'
import { CONDITION_OPTIONS } from '../data/seedData'

const COND_ICONS = {
  Excellent: Sparkles,
  'Very Good': Award,
  Good: ThumbsUp,
  Fair: ShieldCheck,
}

export default function ConditionCards({ value, onChange, error }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-800 mb-2.5">
        Product Condition <span className="text-orange-600">*</span>
      </label>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {CONDITION_OPTIONS.map((item) => {
          const selected = value === item.value
          const Icon = COND_ICONS[item.value] || ShieldCheck
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => onChange(item.value)}
              className={`relative text-left rounded-xl border-2 p-3.5 transition-all cursor-pointer ${
                selected
                  ? 'border-orange-500 bg-orange-50/70 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
              aria-pressed={selected}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                    selected ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                {selected ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    {item.badge}
                  </span>
                )}
              </div>
              <div className={`text-sm font-bold ${selected ? 'text-slate-900' : 'text-slate-800'}`}>
                {item.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.shortDesc}</p>
            </button>
          )
        })}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}
