import { Info } from 'lucide-react'

export default function DemoNoticeBanner({ compact = false, text }) {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl border border-orange-200 bg-orange-50/80 text-orange-900 ${
        compact ? 'px-3.5 py-2 text-xs' : 'px-4 py-3 text-sm'
      }`}
    >
      <Info className={`shrink-0 text-orange-600 ${compact ? 'h-4 w-4 mt-0.5' : 'h-4.5 w-4.5 mt-0.5'}`} />
      <p className="leading-snug">
        <span className="font-semibold">Estimated Demo Valuation:</span>{' '}
        {text ||
          'Prices shown are calculated via configurable frontend formulas for demonstration only and are not verified live market prices.'}
      </p>
    </div>
  )
}
