export function formatCurrency(amount, symbol = '₹') {
  const num = Number(amount)
  if (!Number.isFinite(num)) return `${symbol}0`
  const abs = Math.abs(Math.round(num))
  const formatted = new Intl.NumberFormat('en-IN').format(abs)
  return `${num < 0 ? '-' : ''}${symbol}${formatted}`
}

export function formatShortCurrency(amount, symbol = '₹') {
  const num = Number(amount)
  if (!Number.isFinite(num)) return `${symbol}0`
  if (Math.abs(num) >= 10000000) return `${symbol}${(num / 10000000).toFixed(2)}Cr`
  if (Math.abs(num) >= 100000) return `${symbol}${(num / 100000).toFixed(2)}L`
  if (Math.abs(num) >= 1000) return `${symbol}${(num / 1000).toFixed(1)}k`
  return `${symbol}${Math.round(num)}`
}

export function formatDate(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatDateTime(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function isSameDay(isoString, refDate = new Date()) {
  const d = new Date(isoString)
  return (
    d.getFullYear() === refDate.getFullYear() &&
    d.getMonth() === refDate.getMonth() &&
    d.getDate() === refDate.getDate()
  )
}

export function isSameMonth(isoString, refDate = new Date()) {
  const d = new Date(isoString)
  return (
    d.getFullYear() === refDate.getFullYear() &&
    d.getMonth() === refDate.getMonth()
  )
}

export function generateId(prefix = 'ID') {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase()
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`
}

export function generateValuationId() {
  const year = new Date().getFullYear()
  const num = Math.floor(1000 + Math.random() * 9000)
  return `VAL-${year}-${num}`
}

export function exportToCSV(rows, headers, filename = 'export.csv') {
  const escape = (val) => {
    const str = val === null || val === undefined ? '' : String(val)
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`
    }
    return str
  }

  const lines = [
    headers.map((h) => escape(h.label)).join(','),
    ...rows.map((row) => headers.map((h) => escape(row[h.key])).join(',')),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function readImageFile(file, maxSizeKB = 450) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No file selected'))
    if (!file.type.startsWith('image/')) {
      return reject(new Error('Please select a valid image file (PNG, JPG, WebP, SVG).'))
    }
    if (file.size > maxSizeKB * 1024) {
      return reject(new Error(`Image must be smaller than ${maxSizeKB} KB for LocalStorage persistence.`))
    }
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Failed to read image file.'))
    reader.readAsDataURL(file)
  })
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
