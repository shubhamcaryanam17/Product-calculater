export default function Logo({ variant = 'dark', size = 'md', subtitle = false }) {
  const textColor = variant === 'light' ? 'text-white' : 'text-slate-900'
  const subColor = variant === 'light' ? 'text-slate-400' : 'text-slate-500'
  const dims = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9'
  const titleSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg'

  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className={`${dims} shrink-0`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" fill={variant === 'light' ? '#1E293B' : '#0F172A'} />
        <rect x="12" y="12" width="40" height="40" rx="10" fill="#F97316" />
        <path
          d="M21 38L28 30.5L34.5 36L43.5 24"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36.5 24H43.5V31"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="leading-tight">
        <div className={`font-display font-extrabold tracking-tight ${titleSize} ${textColor}`}>
          Product <span className="text-orange-500">Calculater</span>
        </div>
        {subtitle && (
          <div className={`text-[11px] font-medium ${subColor}`}>
            Fair Market Value Estimator
          </div>
        )}
      </div>
    </div>
  )
}
