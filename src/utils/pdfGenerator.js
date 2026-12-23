/**
 * Minimal pure-JavaScript PDF 1.4 generator for Product Calculater valuation reports.
 * Produces a valid, downloadable .pdf document with zero external PDF dependencies.
 */

function escapePdfText(str) {
  // Replace unsupported Unicode characters (e.g. ₹ -> Rs.) for standard PDF Helvetica WinAnsi encoding
  return String(str ?? '')
    .replace(/₹/g, 'INR ')
    .replace(/[–—]/g, '-')
    .replace(/[•·]/g, '-')
    .replace(/[^\x20-\x7E]/g, '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
}

function wrapText(text, maxChars = 76) {
  const words = String(text || '').split(/\s+/)
  const lines = []
  let line = ''
  for (const w of words) {
    if ((line + ' ' + w).trim().length <= maxChars) {
      line = (line + ' ' + w).trim()
    } else {
      if (line) lines.push(line)
      line = w
    }
  }
  if (line) lines.push(line)
  return lines
}

function fmtMoneyAscii(val, currencyCode = 'INR') {
  const num = Number(val)
  if (!Number.isFinite(num)) return `${currencyCode} 0`
  const formatted = new Intl.NumberFormat('en-IN').format(Math.abs(Math.round(num)))
  return `${num < 0 ? '-' : ''}${currencyCode} ${formatted}`
}

export function generateValuationPdfBlob(valuation, settings = {}) {
  const brandName = settings.brandName || 'Product Calculater'
  const currencyCode = settings.currencyCode || 'INR'
  const ops = []

  const rect = (x, y, w, h, r, g, b, fill = true) => {
    ops.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} ${fill ? 'rg' : 'RG'}`)
    ops.push(`${x} ${y} ${w} ${h} re ${fill ? 'f' : 'S'}`)
  }

  const line = (x1, y1, x2, y2, r = 0.85, g = 0.88, b = 0.91, width = 0.75) => {
    ops.push(`${width} w`)
    ops.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} RG`)
    ops.push(`${x1} ${y1} m ${x2} ${y2} l S`)
  }

  const text = (str, x, y, size = 10, font = 'F1', r = 0.06, g = 0.09, b = 0.16) => {
    ops.push('BT')
    ops.push(`/${font} ${size} Tf`)
    ops.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`)
    ops.push(`1 0 0 1 ${x} ${y} Tm`)
    ops.push(`(${escapePdfText(str)}) Tj`)
    ops.push('ET')
  }

  // Header Banner (Dark Navy)
  rect(0, 742, 595, 100, 0.059, 0.09, 0.165, true)
  // Orange Accent Bar
  rect(0, 736, 595, 6, 0.976, 0.451, 0.086, true)

  text(brandName.toUpperCase(), 40, 800, 18, 'F2', 1, 1, 1)
  text('ESTIMATED PRODUCT VALUATION REPORT (DEMO)', 40, 780, 9.5, 'F1', 0.988, 0.73, 0.455)
  text(`Report ID: ${valuation.id}`, 405, 802, 10, 'F2', 1, 1, 1)
  const dt = new Date(valuation.createdAt || Date.now()).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
  text(`Generated: ${dt}`, 405, 784, 9.5, 'F1', 0.8, 0.84, 0.88)

  // Demo Disclaimer Box
  rect(40, 682, 515, 38, 1.0, 0.969, 0.929, true)
  rect(40, 682, 4, 38, 0.918, 0.345, 0.047, true)
  text('DEMO NOTICE: Estimated Valuation Only', 52, 706, 9, 'F2', 0.604, 0.204, 0.071)
  text(
    'Generated via frontend demonstration formula. Not a verified live market appraisal or official quote.',
    52,
    692,
    8.5,
    'F1',
    0.47,
    0.21,
    0.06
  )

  // Price Summary Cards
  const cardY = 588
  // Min Card
  rect(40, cardY, 162, 76, 0.973, 0.98, 0.988, true)
  rect(40, cardY, 162, 76, 0.886, 0.91, 0.941, false)
  text('ESTIMATED MINIMUM', 54, cardY + 52, 8.5, 'F2', 0.392, 0.455, 0.545)
  text(fmtMoneyAscii(valuation.minPrice, currencyCode), 54, cardY + 26, 15, 'F2', 0.059, 0.09, 0.165)

  // Avg Highlight Card (Orange)
  rect(216, cardY, 163, 76, 0.976, 0.451, 0.086, true)
  text('ESTIMATED AVERAGE', 230, cardY + 52, 8.5, 'F2', 1, 0.95, 0.9)
  text(fmtMoneyAscii(valuation.avgPrice, currencyCode), 230, cardY + 24, 17, 'F2', 1, 1, 1)

  // Max Card
  rect(393, cardY, 162, 76, 0.973, 0.98, 0.988, true)
  rect(393, cardY, 162, 76, 0.886, 0.91, 0.941, false)
  text('ESTIMATED MAXIMUM', 407, cardY + 52, 8.5, 'F2', 0.392, 0.455, 0.545)
  text(fmtMoneyAscii(valuation.maxPrice, currencyCode), 407, cardY + 26, 15, 'F2', 0.059, 0.09, 0.165)

  // Product Summary Section
  let y = 556
  text('PRODUCT & TRANSACTION SUMMARY', 40, y, 10.5, 'F2', 0.059, 0.09, 0.165)
  y -= 8
  line(40, y, 555, y, 0.976, 0.451, 0.086, 1.5)
  y -= 18

  const purposeText = `${valuation.purpose === 'sell' ? 'Sell' : 'Buy'} (${
    valuation.purpose === 'sell' ? 'To' : 'From'
  } ${valuation.customerType === 'dealer' ? 'Dealer' : 'Individual'})`

  const summaryRows = [
    ['Category', valuation.categoryName || '-', 'Brand', valuation.brandName || '-'],
    ['Model', valuation.modelName || '-', 'Year', String(valuation.year || '-')],
    ['Condition', valuation.condition || '-', 'Transaction', purposeText],
  ]

  for (const [k1, v1, k2, v2] of summaryRows) {
    text(k1 + ':', 40, y, 9, 'F2', 0.392, 0.455, 0.545)
    text(v1, 125, y, 9.5, 'F1', 0.059, 0.09, 0.165)
    text(k2 + ':', 305, y, 9, 'F2', 0.392, 0.455, 0.545)
    text(v2, 390, y, 9.5, 'F1', 0.059, 0.09, 0.165)
    y -= 20
  }

  // Category Specs
  const specEntries = Object.entries(valuation.specs || {}).filter(
    ([, val]) => val !== undefined && val !== null && String(val).trim() !== ''
  )
  if (specEntries.length > 0) {
    y -= 8
    text('SPECIFICATIONS', 40, y, 10.5, 'F2', 0.059, 0.09, 0.165)
    y -= 8
    line(40, y, 555, y, 0.886, 0.91, 0.941, 1)
    y -= 18
    for (let i = 0; i < specEntries.length; i += 2) {
      const [sk1, sv1] = specEntries[i]
      const label1 = sk1.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())
      text(label1 + ':', 40, y, 9, 'F2', 0.392, 0.455, 0.545)
      text(String(sv1), 155, y, 9.5, 'F1', 0.059, 0.09, 0.165)
      if (specEntries[i + 1]) {
        const [sk2, sv2] = specEntries[i + 1]
        const label2 = sk2.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())
        text(label2 + ':', 305, y, 9, 'F2', 0.392, 0.455, 0.545)
        text(String(sv2), 420, y, 9.5, 'F1', 0.059, 0.09, 0.165)
      }
      y -= 18
    }
  }

  // Breakdown Table
  y -= 12
  text('VALUATION FORMULA BREAKDOWN', 40, y, 10.5, 'F2', 0.059, 0.09, 0.165)
  y -= 8
  line(40, y, 555, y, 0.976, 0.451, 0.086, 1.5)
  y -= 20

  rect(40, y - 4, 515, 20, 0.945, 0.961, 0.976, true)
  text('Factor', 50, y + 3, 9, 'F2', 0.2, 0.25, 0.33)
  text('Amount', 455, y + 3, 9, 'F2', 0.2, 0.25, 0.33)
  y -= 20

  const breakdown = Array.isArray(valuation.breakdown) ? valuation.breakdown : []
  for (const item of breakdown.slice(0, 12)) {
    if (y < 95) break
    const valStr =
      item.type === 'base'
        ? fmtMoneyAscii(item.value, currencyCode)
        : `${item.value >= 0 ? '+' : ''}${fmtMoneyAscii(item.value, currencyCode)}`
    text(String(item.label).slice(0, 62), 50, y, 8.8, 'F1', 0.059, 0.09, 0.165)
    text(
      valStr,
      455,
      y,
      8.8,
      'F2',
      item.type === 'base' ? 0.059 : item.value >= 0 ? 0.08 : 0.72,
      item.type === 'base' ? 0.09 : item.value >= 0 ? 0.5 : 0.14,
      item.type === 'base' ? 0.165 : item.value >= 0 ? 0.24 : 0.14
    )
    y -= 6
    line(40, y, 555, y, 0.92, 0.94, 0.96, 0.5)
    y -= 13
  }

  // Final Row
  y -= 4
  rect(40, y - 6, 515, 24, 0.059, 0.09, 0.165, true)
  text('FINAL ESTIMATED AVERAGE VALUE (DEMO)', 50, y + 3, 9.5, 'F2', 1, 1, 1)
  text(fmtMoneyAscii(valuation.avgPrice, currencyCode), 445, y + 3, 10.5, 'F2', 0.984, 0.573, 0.235)

  // Footer
  line(40, 64, 555, 64, 0.886, 0.91, 0.941, 0.8)
  const footerLines = wrapText(
    settings.demoDisclaimer ||
      'This document contains estimated demo valuation figures produced by Product Calculater using client-side sample rules.',
    95
  )
  let fy = 50
  for (const fl of footerLines.slice(0, 2)) {
    text(fl, 40, fy, 7.8, 'F1', 0.392, 0.455, 0.545)
    fy -= 11
  }
  text(
    `${brandName} | ${settings.contactEmail || 'support@productcalculater.com'}`,
    40,
    24,
    8,
    'F2',
    0.059,
    0.09,
    0.165
  )

  const streamContent = ops.join('\n')
  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /MediaBox [0 0 595 842] /Contents 6 0 R >> endobj',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj',
    `6 0 obj << /Length ${streamContent.length} >> stream\n${streamContent}\nendstream endobj`,
  ]

  let pdf = '%PDF-1.4\n'
  const offsets = [0]
  for (const obj of objects) {
    offsets.push(pdf.length)
    pdf += obj + '\n'
  }
  const xrefOffset = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n`
  pdf += '0000000000 65535 f \n'
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n'
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`

  return new Blob([pdf], { type: 'application/pdf' })
}

export function downloadValuationPdf(valuation, settings = {}) {
  const blob = generateValuationPdfBlob(valuation, settings)
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${valuation.id}-${String(valuation.modelName || 'report').replace(/\s+/g, '-')}.pdf`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
