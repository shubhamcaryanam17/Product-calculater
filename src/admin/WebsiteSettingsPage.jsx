import { useState } from 'react'
import { RotateCcw, Save } from 'lucide-react'
import { FormField, inputClass } from '../calculator/FormField'
import { ConfirmDialog } from '../components/Modal'
import PageHeader from '../components/PageHeader'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'

const CURRENCY_OPTIONS = [
  { code: 'INR', symbol: '₹', label: 'INR (₹) — Indian Rupee' },
  { code: 'USD', symbol: '$', label: 'USD ($) — US Dollar' },
  { code: 'EUR', symbol: '€', label: 'EUR (€) — Euro' },
  { code: 'GBP', symbol: '£', label: 'GBP (£) — British Pound' },
]

export default function WebsiteSettingsPage() {
  const { settings, setSettings, resetAllDemoData } = useAppData()
  const { showToast } = useToast()
  const [form, setForm] = useState({ ...settings })
  const [resetOpen, setResetOpen] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setSettings(form)
    showToast('Website settings saved to LocalStorage!', 'success')
  }

  const handleCurrencyChange = (code) => {
    const picked = CURRENCY_OPTIONS.find((c) => c.code === code) || CURRENCY_OPTIONS[0]
    setForm((p) => ({ ...p, currencyCode: picked.code, currencySymbol: picked.symbol }))
  }

  const handleResetAll = () => {
    resetAllDemoData()
    showToast('All demo data restored to initial defaults.', 'info')
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader
        title="Website Settings"
        description="Customize branding details, contact info, display currency, and demo disclaimers."
      />

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Brand Name">
            <input
              type="text"
              value={form.brandName}
              onChange={(e) => setForm((p) => ({ ...p, brandName: e.target.value }))}
              className={inputClass()}
            />
          </FormField>
          <FormField label="Display Currency">
            <select
              value={form.currencyCode}
              onChange={(e) => handleCurrencyChange(e.target.value)}
              className={inputClass()}
            >
              {CURRENCY_OPTIONS.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField label="Tagline">
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
            className={inputClass()}
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Contact Email">
            <input
              type="email"
              value={form.contactEmail}
              onChange={(e) => setForm((p) => ({ ...p, contactEmail: e.target.value }))}
              className={inputClass()}
            />
          </FormField>
          <FormField label="Contact Phone">
            <input
              type="text"
              value={form.contactPhone}
              onChange={(e) => setForm((p) => ({ ...p, contactPhone: e.target.value }))}
              className={inputClass()}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Office Address">
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
              className={inputClass()}
            />
          </FormField>
          <FormField label="Working Hours">
            <input
              type="text"
              value={form.workingHours}
              onChange={(e) => setForm((p) => ({ ...p, workingHours: e.target.value }))}
              className={inputClass()}
            />
          </FormField>
        </div>

        <FormField label="Demo Disclaimer Banner Text">
          <textarea
            rows="3"
            value={form.demoDisclaimer}
            onChange={(e) => setForm((p) => ({ ...p, demoDisclaimer: e.target.value }))}
            className={inputClass()}
          />
        </FormField>

        <FormField label="Footer Note">
          <input
            type="text"
            value={form.footerNote}
            onChange={(e) => setForm((p) => ({ ...p, footerNote: e.target.value }))}
            className={inputClass()}
          />
        </FormField>

        <div className="pt-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <button
            type="button"
            onClick={() => setResetOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset All Demo Data
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            Save Settings
          </button>
        </div>
      </form>

      <ConfirmDialog
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={handleResetAll}
        title="Reset All Demo Data?"
        message="This restores categories, brands, models, variants, pricing, depreciation rules, sample valuations, enquiries, and website settings back to initial defaults. Your admin password will remain intact."
        confirmText="Reset Demo Data"
      />
    </div>
  )
}
