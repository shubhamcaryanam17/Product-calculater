import { useState } from 'react'
import { Eye, EyeOff, KeyRound, ShieldAlert } from 'lucide-react'
import { FormField, inputClass } from '../calculator/FormField'
import PageHeader from '../components/PageHeader'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'

export default function ChangePasswordPage() {
  const { changeAdminPassword, adminCreds } = useAppData()
  const { showToast } = useToast()

  const [form, setForm] = useState({ current: '', next: '', confirm: '' })
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.current || !form.next || !form.confirm) {
      setError('Please fill in all password fields.')
      return
    }
    if (form.next.length < 6) {
      setError('New password must be at least 6 characters long.')
      return
    }
    if (form.next !== form.confirm) {
      setError('New password and confirm password do not match.')
      return
    }

    const res = changeAdminPassword(form.current, form.next)
    if (!res.ok) {
      setError(res.error)
      return
    }

    setForm({ current: '', next: '', confirm: '' })
    showToast('Admin password updated in LocalStorage!', 'success')
  }

  return (
    <div className="max-w-xl space-y-6">
      <PageHeader
        title="Change Password"
        description={`Update demo administrator credentials for ${adminCreds?.email || 'admin'}.`}
      />

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            Frontend demonstration only: this updates the password value stored inside browser LocalStorage and does not provide production authentication security.
          </span>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Current Password" required>
            <div className="relative">
              <input
                type={show ? 'text' : 'password'}
                value={form.current}
                onChange={(e) => setForm((p) => ({ ...p, current: e.target.value }))}
                placeholder="Enter current password"
                className={inputClass()}
              />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </FormField>

          <FormField label="New Password" required hint="Minimum 6 characters">
            <input
              type={show ? 'text' : 'password'}
              value={form.next}
              onChange={(e) => setForm((p) => ({ ...p, next: e.target.value }))}
              placeholder="Enter new password"
              className={inputClass()}
            />
          </FormField>

          <FormField label="Confirm New Password" required>
            <input
              type={show ? 'text' : 'password'}
              value={form.confirm}
              onChange={(e) => setForm((p) => ({ ...p, confirm: e.target.value }))}
              placeholder="Re-enter new password"
              className={inputClass()}
            />
          </FormField>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 cursor-pointer w-full sm:w-auto"
          >
            <KeyRound className="h-4 w-4" />
            Update Password
          </button>
        </form>
      </div>
    </div>
  )
}
