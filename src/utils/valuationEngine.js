/**
 * Transparent frontend demonstration valuation formula.
 * Uses LocalStorage-configured pricing, depreciation rules, condition adjustments,
 * purpose/customer-type modifiers, and category-specific attributes.
 * Note: Produces estimated demo valuations, NOT verified live market prices.
 */

const roundToStep = (val, step = 100) => {
  if (val >= 100000) return Math.round(val / 1000) * 1000
  if (val >= 10000) return Math.round(val / 500) * 500
  return Math.round(val / step) * step
}

function getAgeRetention(age, rules) {
  const schedule = [...(rules?.ageSchedule || [])].sort((a, b) => a.age - b.age)
  const exact = schedule.find((item) => Number(item.age) === age)
  if (exact) return Number(exact.retentionPercent) / 100
  const maxEntry = schedule[schedule.length - 1]
  if (maxEntry && age > Number(maxEntry.age)) {
    const extraYears = age - Number(maxEntry.age)
    const floor = Number(rules?.beyondMaxRetentionPercent ?? 18)
    const decayed = Number(maxEntry.retentionPercent) - extraYears * 2.5
    return Math.max(floor, decayed) / 100
  }
  return 0.5
}

export function calculateValuation({
  category,
  model,
  variant,
  purpose,
  customerType,
  year,
  condition,
  specs,
  pricingList,
  depreciationRules,
}) {
  const currentYear = new Date().getFullYear()
  const age = Math.max(0, currentYear - Number(year || currentYear))

  // Locate pricing rule (model-specific -> category average fallback)
  let pricing = pricingList.find((p) => p.modelId === model?.id)
  if (!pricing) {
    const catPrices = pricingList.filter((p) => p.categoryId === category?.id)
    const avgBase = catPrices.length
      ? catPrices.reduce((s, p) => s + Number(p.basePrice || 0), 0) / catPrices.length
      : category?.slug === 'car'
        ? 950000
        : category?.slug === 'tv'
          ? 65000
          : category?.slug === 'mobile'
            ? 55000
            : 32000
    pricing = {
      basePrice: avgBase,
      minFloor: Math.round(avgBase * 0.16),
      maxCap: Math.round(avgBase * 1.15),
      individualMultiplier: 1.0,
      dealerMultiplier: 0.86,
    }
  }

  const basePrice = Number(pricing.basePrice || 50000)
  let current = basePrice
  const breakdown = [{ label: 'Demo Base Reference Price', value: basePrice, type: 'base' }]

  // 1. Variant modifier (mainly Cars)
  if (variant && Number(variant.priceAdjustPercent || 0) !== 0) {
    const delta = current * (Number(variant.priceAdjustPercent) / 100)
    current += delta
    breakdown.push({
      label: `Variant Adjustment (${variant.name}: ${variant.priceAdjustPercent > 0 ? '+' : ''}${variant.priceAdjustPercent}%)`,
      value: Math.round(delta),
      type: 'adjustment',
    })
  }

  // 2. Age Depreciation + Category Annual Depreciation Boost
  const catRule = depreciationRules?.categoryRules?.[category?.id] || {}
  const baseRetention = getAgeRetention(age, depreciationRules)
  const boostFactor = Number(catRule.annualDepreciationBoost || 0) / 100
  const effectiveRetention = Math.max(0.15, Math.min(0.95, baseRetention - Math.min(age, 6) * (boostFactor * 0.18)))
  const afterAge = current * effectiveRetention
  breakdown.push({
    label: `Age Depreciation (${age} ${age === 1 ? 'year' : 'years'} old, ${Math.round(effectiveRetention * 100)}% retained)`,
    value: Math.round(afterAge - current),
    type: 'adjustment',
  })
  current = afterAge

  // 3. Category-Specific Adjustments
  if (category?.slug === 'car') {
    const fuel = specs.fuelType
    if (fuel === 'Diesel' && catRule.dieselAdjustment) {
      const d = current * (Number(catRule.dieselAdjustment) / 100)
      current += d
      breakdown.push({ label: 'Fuel Type (Diesel)', value: Math.round(d), type: 'adjustment' })
    } else if (fuel === 'Electric' && catRule.evAdjustment) {
      const d = current * (Number(catRule.evAdjustment) / 100)
      current += d
      breakdown.push({ label: 'Fuel Type (Electric)', value: Math.round(d), type: 'adjustment' })
    } else if (fuel === 'Hybrid' && catRule.hybridAdjustment) {
      const d = current * (Number(catRule.hybridAdjustment) / 100)
      current += d
      breakdown.push({ label: 'Fuel Type (Hybrid)', value: Math.round(d), type: 'adjustment' })
    } else if (fuel === 'CNG' && catRule.cngAdjustment) {
      const d = current * (Number(catRule.cngAdjustment) / 100)
      current += d
      breakdown.push({ label: 'Fuel Type (CNG)', value: Math.round(d), type: 'adjustment' })
    }

    if (specs.transmission === 'Automatic' && catRule.automaticAdjustment) {
      const d = current * (Number(catRule.automaticAdjustment) / 100)
      current += d
      breakdown.push({ label: 'Transmission (Automatic)', value: Math.round(d), type: 'adjustment' })
    }

    const km = Number(specs.kmDriven || 0)
    const expectedKm = Math.max(10000, age * Number(catRule.expectedKmPerYear || 10000))
    const kmDiff = km - expectedKm
    if (Math.abs(kmDiff) >= 5000) {
      const pct = Math.max(-22, Math.min(8, -(kmDiff / 10000) * Number(catRule.kmPenaltyPer10k || 1.8)))
      const d = current * (pct / 100)
      current += d
      breakdown.push({
        label: `Odometer Reading (${km.toLocaleString('en-IN')} km vs ~${expectedKm.toLocaleString('en-IN')} km expected)`,
        value: Math.round(d),
        type: 'adjustment',
      })
    }

    const ownerCount = specs.owners === '4+' ? 4 : Number(specs.owners || 1)
    if (ownerCount > 1) {
      const pct = -(ownerCount - 1) * Number(catRule.ownerPenaltyPercent || 5.5)
      const d = current * (pct / 100)
      current += d
      breakdown.push({
        label: `Ownership History (${specs.owners} owners)`,
        value: Math.round(d),
        type: 'adjustment',
      })
    }
  } else if (category?.slug === 'fridge') {
    const typeMultMap = {
      'Side-by-Side': Number(catRule.sideBySideMultiplier || 1.15),
      Convertible: 1.08,
      'Triple Door': 1.1,
      'Double Door': Number(catRule.doubleDoorMultiplier || 1.05),
      'Single Door': Number(catRule.singleDoorMultiplier || 0.92),
    }
    const mult = typeMultMap[specs.fridgeType] || 1.0
    if (mult !== 1) {
      const d = current * (mult - 1)
      current += d
      breakdown.push({ label: `Refrigerator Type (${specs.fridgeType})`, value: Math.round(d), type: 'adjustment' })
    }

    const capBonus = { 'Under 200L': -0.05, '200L - 260L': 0, '260L - 350L': 0.05, '350L - 500L': 0.1, '500L+': 0.16 }
    if (capBonus[specs.capacity]) {
      const d = current * capBonus[specs.capacity]
      current += d
      breakdown.push({ label: `Capacity (${specs.capacity})`, value: Math.round(d), type: 'adjustment' })
    }

    const star = Number(String(specs.energyRating || '3').charAt(0))
    const starDiff = star - 3
    if (starDiff !== 0) {
      const d = current * ((starDiff * Number(catRule.starRatingBonusPerStar || 2.5)) / 100)
      current += d
      breakdown.push({ label: `Energy Rating (${specs.energyRating})`, value: Math.round(d), type: 'adjustment' })
    }
  } else if (category?.slug === 'washing-machine') {
    const mult =
      specs.machineType === 'Front Load'
        ? Number(catRule.frontLoadMultiplier || 1.14)
        : Number(catRule.topLoadMultiplier || 1.0)
    if (mult !== 1) {
      const d = current * (mult - 1)
      current += d
      breakdown.push({ label: `Machine Type (${specs.machineType})`, value: Math.round(d), type: 'adjustment' })
    }

    const autoPct =
      specs.automation === 'Fully Automatic'
        ? Number(catRule.fullyAutomaticBonus || 8)
        : Number(catRule.semiAutomaticPenalty || -10)
    const dAuto = current * (autoPct / 100)
    current += dAuto
    breakdown.push({ label: `Automation (${specs.automation})`, value: Math.round(dAuto), type: 'adjustment' })

    const capMap = { '6 kg': -0.06, '6.5 kg': -0.03, '7 kg': 0, '7.5 kg': 0.03, '8 kg': 0.06, '9 kg': 0.1, '10 kg+': 0.14 }
    if (capMap[specs.capacity]) {
      const d = current * capMap[specs.capacity]
      current += d
      breakdown.push({ label: `Drum Capacity (${specs.capacity})`, value: Math.round(d), type: 'adjustment' })
    }
  } else if (category?.slug === 'tv') {
    const sizeMap = { '32"': -0.18, '40"': -0.1, '43"': -0.06, '50"': 0, '55"': 0.08, '65"': 0.2, '75"+': 0.34 }
    if (sizeMap[specs.screenSize]) {
      const d = current * sizeMap[specs.screenSize]
      current += d
      breakdown.push({ label: `Screen Size (${specs.screenSize})`, value: Math.round(d), type: 'adjustment' })
    }

    const techMap = {
      OLED: Number(catRule.oledMultiplier || 1.25),
      QLED: Number(catRule.qledMultiplier || 1.12),
      'Mini LED': 1.18,
      LED: Number(catRule.ledMultiplier || 1.0),
    }
    const techMult = techMap[specs.displayTech] || 1
    if (techMult !== 1) {
      const d = current * (techMult - 1)
      current += d
      breakdown.push({ label: `Display Technology (${specs.displayTech})`, value: Math.round(d), type: 'adjustment' })
    }

    if (specs.resolution === '4K UHD') {
      const d = current * (Number(catRule.uhd4kBonusPercent || 10) / 100)
      current += d
      breakdown.push({ label: 'Resolution (4K UHD)', value: Math.round(d), type: 'adjustment' })
    } else if (specs.resolution === '8K UHD') {
      const d = current * (Number(catRule.uhd8kBonusPercent || 22) / 100)
      current += d
      breakdown.push({ label: 'Resolution (8K UHD)', value: Math.round(d), type: 'adjustment' })
    } else if (specs.resolution === 'HD Ready (720p)') {
      const d = current * -0.1
      current += d
      breakdown.push({ label: 'Resolution (HD Ready)', value: Math.round(d), type: 'adjustment' })
    }

    if (specs.smartTv === 'Yes') {
      const d = current * (Number(catRule.smartTvBonusPercent || 8) / 100)
      current += d
      breakdown.push({ label: 'Smart TV Features', value: Math.round(d), type: 'adjustment' })
    } else {
      const d = current * -0.08
      current += d
      breakdown.push({ label: 'Non-Smart TV Adjustment', value: Math.round(d), type: 'adjustment' })
    }
  } else if (category?.slug === 'mobile') {
    const ramSteps = { '4 GB': -1, '6 GB': 0, '8 GB': 1, '12 GB': 2, '16 GB': 3 }
    const ramDelta = (ramSteps[specs.ram] ?? 0) * Number(catRule.ramBonusPerStep || 4)
    if (ramDelta !== 0) {
      const d = current * (ramDelta / 100)
      current += d
      breakdown.push({ label: `RAM Configuration (${specs.ram})`, value: Math.round(d), type: 'adjustment' })
    }

    const storageSteps = { '64 GB': -1, '128 GB': 0, '256 GB': 1, '512 GB': 2, '1 TB': 3 }
    const storageDelta = (storageSteps[specs.storage] ?? 0) * Number(catRule.storageBonusPerStep || 7)
    if (storageDelta !== 0) {
      const d = current * (storageDelta / 100)
      current += d
      breakdown.push({ label: `Storage Capacity (${specs.storage})`, value: Math.round(d), type: 'adjustment' })
    }

    if (specs.batteryHealth === 'Below 80%') {
      const d = current * (-Number(catRule.lowBatteryPenaltyPercent || 9) / 100)
      current += d
      breakdown.push({ label: `Battery Health (${specs.batteryHealth})`, value: Math.round(d), type: 'adjustment' })
    } else if (specs.batteryHealth === '80% - 84%' || specs.batteryHealth === '85% - 89%') {
      const d = current * (-Number(catRule.midBatteryPenaltyPercent || 4) / 100)
      current += d
      breakdown.push({ label: `Battery Health (${specs.batteryHealth})`, value: Math.round(d), type: 'adjustment' })
    }

    const screenMap = {
      Flawless: 0,
      'Minor Scratches': -5,
      'Heavy Scratches': -12,
      'Cracked / Damaged': -Number(catRule.screenCrackPenaltyPercent || 22),
    }
    const screenPct = screenMap[specs.screenCondition] ?? 0
    if (screenPct !== 0) {
      const d = current * (screenPct / 100)
      current += d
      breakdown.push({ label: `Screen Condition (${specs.screenCondition})`, value: Math.round(d), type: 'adjustment' })
    }

    const bodyMap = {
      Flawless: 0,
      'Light Scratches': -3,
      'Minor Dents': -Number(catRule.bodyScratchPenaltyPercent || 8),
      'Heavy Wear / Dents': -14,
    }
    const bodyPct = bodyMap[specs.bodyCondition] ?? 0
    if (bodyPct !== 0) {
      const d = current * (bodyPct / 100)
      current += d
      breakdown.push({ label: `Body Condition (${specs.bodyCondition})`, value: Math.round(d), type: 'adjustment' })
    }
  }

  // 4. Overall Condition Multiplier
  const condMult = Number(depreciationRules?.conditionAdjustments?.[condition] ?? 1.0)
  if (condMult !== 1) {
    const d = current * (condMult - 1)
    current += d
    breakdown.push({
      label: `Overall Condition (${condition})`,
      value: Math.round(d),
      type: 'adjustment',
    })
  }

  // 5. Purpose (Sell / Buy) + Customer Type (Individual / Dealer)
  const purposeMult = Number(depreciationRules?.purposeAdjustments?.[purpose] ?? 1.0)
  const typeMult =
    customerType === 'dealer'
      ? Number(pricing.dealerMultiplier ?? 0.86)
      : Number(pricing.individualMultiplier ?? 1.0)

  const combinedMult = purposeMult * typeMult
  const targetLabel = `${purpose === 'sell' ? 'Sell to' : 'Buy from'} ${customerType === 'dealer' ? 'Dealer' : 'Individual'}`
  if (Math.abs(combinedMult - 1) > 0.001) {
    const d = current * (combinedMult - 1)
    current += d
    breakdown.push({
      label: `Transaction Type (${targetLabel})`,
      value: Math.round(d),
      type: 'adjustment',
    })
  }

  // 6. Clamp to Admin Min Floor & Max Cap
  const minFloor = Number(pricing.minFloor || basePrice * 0.14)
  const maxCap = Number(pricing.maxCap || basePrice * 1.15)
  const clamped = Math.min(maxCap, Math.max(minFloor, current))
  const avgPrice = roundToStep(clamped)
  const spread = Number(depreciationRules?.priceSpreadPercent ?? 6) / 100
  const minPrice = roundToStep(Math.max(minFloor * 0.92, avgPrice * (1 - spread)))
  const maxPrice = roundToStep(Math.min(maxCap * 1.04, avgPrice * (1 + spread)))

  return {
    basePrice,
    minPrice,
    avgPrice,
    maxPrice,
    breakdown,
    age,
    effectiveRetention: Math.round(effectiveRetention * 100),
  }
}

export function buildDepreciationProjection(valuation, depreciationRules) {
  const currentYear = new Date().getFullYear()
  const baseAge = Math.max(0, currentYear - Number(valuation.year || currentYear))
  const startRetention = getAgeRetention(baseAge, depreciationRules)
  const points = []

  for (let i = 0; i <= 5; i++) {
    const futureAge = baseAge + i
    const futureRetention = getAgeRetention(futureAge, depreciationRules)
    const ratio = startRetention > 0 ? futureRetention / startRetention : Math.pow(0.88, i)
    const projected = i === 0 ? valuation.avgPrice : roundToStep(Math.max(valuation.basePrice * 0.12, valuation.avgPrice * ratio))
    points.push({
      year: String(currentYear + i),
      value: projected,
      label: i === 0 ? 'Current' : `+${i} yr`,
    })
  }
  return points
}
