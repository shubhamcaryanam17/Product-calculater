import { useState } from 'react'
import { RotateCcw, Save } from 'lucide-react'
import { FormField, inputClass } from '../calculator/FormField'
import PageHeader from '../components/PageHeader'
import { INITIAL_DEPRECIATION_RULES } from '../data/seedData'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'

export default function DepreciationRulesPage() {
  const { depreciationRules, setDepreciationRules } = useAppData()
  const { showToast } = useToast()

  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(depreciationRules)))

  const updateAge = (idx, value) => {
    setDraft((prev) => ({
      ...prev,
      ageSchedule: prev.ageSchedule.map((row, i) =>
        i === idx ? { ...row, retentionPercent: Math.max(5, Math.min(100, Number(value) || 0)) } : row
      ),
    }))
  }

  const updateCondition = (key, value) => {
    setDraft((prev) => ({
      ...prev,
      conditionAdjustments: {
        ...prev.conditionAdjustments,
        [key]: Number(value) || 1,
      },
    }))
  }

  const updatePurpose = (key, value) => {
    setDraft((prev) => ({
      ...prev,
      purposeAdjustments: {
        ...prev.purposeAdjustments,
        [key]: Number(value) || 1,
      },
    }))
  }

  const updateCategoryRule = (catId, field, value) => {
    setDraft((prev) => ({
      ...prev,
      categoryRules: {
        ...prev.categoryRules,
        [catId]: {
          ...prev.categoryRules[catId],
          [field]: Number(value),
        },
      },
    }))
  }

  const handleSave = () => {
    setDepreciationRules(draft)
    showToast('Depreciation rules saved to LocalStorage!', 'success')
  }

  const handleResetDefaults = () => {
    const fresh = JSON.parse(JSON.stringify(INITIAL_DEPRECIATION_RULES))
    setDraft(fresh)
    setDepreciationRules(fresh)
    showToast('Depreciation rules reset to defaults.', 'info')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Depreciation Rules"
        description="Configure age-based retention percentages, condition multipliers, and category-specific adjustments."
        actions={
          <>
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-5 py-2 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer"
            >
              <Save className="h-4 w-4" /> Save All Rules
            </button>
          </>
        }
      />

      {/* Age-Based Depreciation */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h2 className="text-base font-bold text-slate-900">Age-Based Value Retention (%)</h2>
        <p className="text-xs text-slate-500 mb-4">
          Percentage of base reference price retained at each product age.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {draft.ageSchedule.map((row, idx) => (
            <div key={row.age} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                {row.age === 0 ? '0 Years (New)' : `${row.age} ${row.age === 1 ? 'Year' : 'Years'}`}
              </label>
              <input
                type="number"
                min="5"
                max="100"
                value={row.retentionPercent}
                onChange={(e) => updateAge(idx, e.target.value)}
                className={inputClass()}
              />
            </div>
          ))}
        </div>
        <div className="mt-4 max-w-xs">
          <FormField label="Floor Retention Beyond 10 Years (%)">
            <input
              type="number"
              min="5"
              max="50"
              value={draft.beyondMaxRetentionPercent}
              onChange={(e) => setDraft((p) => ({ ...p, beyondMaxRetentionPercent: Number(e.target.value) || 15 }))}
              className={inputClass()}
            />
          </FormField>
        </div>
      </div>

      {/* Condition & Purpose Multipliers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Condition-Based Adjustments</h2>
          <p className="text-xs text-slate-500 mb-4">Multiplier applied based on selected condition card (e.g. 1.08 = +8%).</p>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(draft.conditionAdjustments).map(([label, val]) => (
              <FormField key={label} label={label}>
                <input
                  type="number"
                  step="0.01"
                  min="0.4"
                  max="1.4"
                  value={val}
                  onChange={(e) => updateCondition(label, e.target.value)}
                  className={inputClass()}
                />
              </FormField>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Transaction &amp; Range Spread</h2>
          <p className="text-xs text-slate-500 mb-4">Adjust Sell vs Buy pricing and min/max +/- range band.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label="Sell Multiplier">
              <input
                type="number"
                step="0.01"
                value={draft.purposeAdjustments.sell}
                onChange={(e) => updatePurpose('sell', e.target.value)}
                className={inputClass()}
              />
            </FormField>
            <FormField label="Buy Multiplier">
              <input
                type="number"
                step="0.01"
                value={draft.purposeAdjustments.buy}
                onChange={(e) => updatePurpose('buy', e.target.value)}
                className={inputClass()}
              />
            </FormField>
            <FormField label="Min/Max Spread (%)">
              <input
                type="number"
                min="1"
                max="20"
                value={draft.priceSpreadPercent}
                onChange={(e) => setDraft((p) => ({ ...p, priceSpreadPercent: Number(e.target.value) || 6 }))}
                className={inputClass()}
              />
            </FormField>
          </div>
        </div>
      </div>

      {/* Category-Wise Adjustments */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900">Category-Wise Adjustments</h2>
          <p className="text-xs text-slate-500">Fine-tune category-specific bonuses, penalties, and annual depreciation speed.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(draft.categoryRules).map(([catId, rule]) => (
            <div key={catId} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2">
                {rule.name}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(rule)
                  .filter(([k]) => k !== 'name')
                  .map(([field, val]) => (
                    <FormField
                      key={field}
                      label={field.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())}
                    >
                      <input
                        type="number"
                        step="0.1"
                        value={val}
                        onChange={(e) => updateCategoryRule(catId, field, e.target.value)}
                        className={inputClass()}
                      />
                    </FormField>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
