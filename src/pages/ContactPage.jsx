import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { FormField, inputClass } from '../calculator/FormField'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { generateId } from '../utils/formatters'

export default function ContactPage() {
  const { categories, settings, addEnquiry } = useAppData()
  const { showToast } = useToast()

  const [form, setForm] = useState({
    customerName: '',
    mobile: '',
    email: '',
    category: categories[0]?.name || 'Car',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const validate = () => {
    const e = {}
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      e.customerName = 'Please enter your full name.'
    }
    const digits = form.mobile.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) {
      e.mobile = 'Please enter a valid 10-digit mobile number.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = 'Please enter a valid email address.'
    }
    if (!form.category) {
      e.category = 'Please select a product category.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      e.message = 'Please enter a message (at least 10 characters).'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const enquiry = {
      id: generateId('ENQ').slice(0, 14),
      customerName: form.customerName.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim(),
      category: form.category,
      message: form.message.trim(),
      status: 'New',
      createdAt: new Date().toISOString(),
    }

    addEnquiry(enquiry)
    setSubmitted(enquiry)
    setForm({
      customerName: '',
      mobile: '',
      email: '',
      category: categories[0]?.name || 'Car',
      message: '',
    })
    showToast('Your enquiry has been saved and sent to Admin Dashboard!', 'success')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-bold uppercase tracking-wider text-orange-600">Contact Us</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1 tracking-tight">
          Send a Product Enquiry
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Have questions about a valuation estimate, pricing rule, or product model? Submit the form below — it is saved immediately in LocalStorage and viewable in the Admin Dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Enquiry Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          {submitted && (
            <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-sm text-emerald-900">
                <p className="font-bold">Enquiry Submitted ({submitted.id})</p>
                <p className="mt-0.5 text-emerald-800">
                  Thank you, {submitted.customerName}. Your message for {submitted.category} is now visible in Admin &rarr; Customer Enquiries.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Customer Name" required error={errors.customerName}>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={form.customerName}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, customerName: e.target.value }))
                    setErrors((p) => ({ ...p, customerName: undefined }))
                  }}
                  className={inputClass(errors.customerName)}
                />
              </FormField>

              <FormField label="Mobile Number" required error={errors.mobile}>
                <input
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={form.mobile}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, mobile: e.target.value }))
                    setErrors((p) => ({ ...p, mobile: undefined }))
                  }}
                  className={inputClass(errors.mobile)}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Email" required error={errors.email}>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, email: e.target.value }))
                    setErrors((p) => ({ ...p, email: undefined }))
                  }}
                  className={inputClass(errors.email)}
                />
              </FormField>

              <FormField label="Product Category" required error={errors.category}>
                <select
                  value={form.category}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, category: e.target.value }))
                    setErrors((p) => ({ ...p, category: undefined }))
                  }}
                  className={inputClass(errors.category)}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <FormField label="Message" required error={errors.message}>
              <textarea
                rows="5"
                placeholder="Tell us about your product or valuation question..."
                value={form.message}
                onChange={(e) => {
                  setForm((p) => ({ ...p, message: e.target.value }))
                  setErrors((p) => ({ ...p, message: undefined }))
                }}
                className={inputClass(errors.message)}
              />
            </FormField>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Submit Enquiry
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-7 space-y-5">
            <h2 className="text-lg font-bold">Reach {settings.brandName}</h2>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Email Support
                  </div>
                  <div className="mt-0.5 font-medium text-white">{settings.contactEmail}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Phone
                  </div>
                  <div className="mt-0.5 font-medium text-white">{settings.contactPhone}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Office Address
                  </div>
                  <div className="mt-0.5">{settings.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Working Hours
                  </div>
                  <div className="mt-0.5">{settings.workingHours}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5 text-sm text-orange-900">
            <p className="font-bold">Frontend Demo Notice</p>
            <p className="mt-1 text-xs leading-relaxed text-orange-800">
              Enquiries submitted here are stored locally inside your browser’s LocalStorage so you can review, filter, update status, or delete them directly inside the Admin Dashboard without any server.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
