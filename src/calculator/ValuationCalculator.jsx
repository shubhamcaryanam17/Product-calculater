import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Building2, Calculator, RotateCcw, ShoppingBag, Tag, User } from 'lucide-react'
import CategoryIcon from '../components/CategoryIcon'
import ConditionCards from '../components/ConditionCards'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'
import { generateValuationId } from '../utils/formatters'
import { calculateValuation } from '../utils/valuationEngine'
import CarCalculatorForm from './CarCalculatorForm'
import FridgeCalculatorForm from './FridgeCalculatorForm'
import MobileCalculatorForm from './MobileCalculatorForm'
import TvCalculatorForm from './TvCalculatorForm'
import WashingMachineCalculatorForm from './WashingMachineCalculatorForm'

const EMPTY_BY_SLUG = {
  car: {
    brandId: '',
    modelId: '',
    year: '',
    variantId: '',
    fuelType: '',
    transmission: '',
    kmDriven: '',
    owners: '1',
  },
  fridge: {
    brandId: '',
    modelId: '',
    fridgeType: '',
    capacity: '',
    year: '',
    energyRating: '',
  },
  'washing-machine': {
    brandId: '',
    modelId: '',
    machineType: '',
    capacity: '',
    year: '',
    automation: '',
  },
  tv: {
    brandId: '',
    modelId: '',
    screenSize: '',
    displayTech: '',
    year: '',
    resolution: '',
    smartTv: '',
  },
  mobile: {
    brandId: '',
    modelId: '',
    ram: '',
    storage: '',
    year: '',
    batteryHealth: '',
    screenCondition: '',
    bodyCondition: '',
  },
}

export default function ValuationCalculator({ selectedCategorySlug, onCategoryChange }) {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { categories, brands, models, variants, pricing, depreciationRules, addValuation } = useAppData()

  const activeCategories = useMemo(
    () => [...categories].filter((c) => c.active).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)),
    [categories]
  )

  const [localCatId, setLocalCatId] = useState(() => activeCategories[0]?.id || '')
  const activeCategory = useMemo(() => {
    if (selectedCategorySlug) {
      const match = activeCategories.find((c) => c.slug === selectedCategorySlug)
      if (match) return match
    }
    return activeCategories.find((c) => c.id === localCatId) || activeCategories[0] || null
  }, [activeCategories, selectedCategorySlug, localCatId])

  const catSlug = activeCategory?.slug || 'car'
  const [purpose, setPurpose] = useState('sell') // 'sell' | 'buy'
  const [customerType, setCustomerType] = useState('individual') // 'individual' | 'dealer'
  const [condition, setCondition] = useState('Very Good')
  const [formBySlug, setFormBySlug] = useState({})
  const [errors, setErrors] = useState({})

  const formValues = formBySlug[catSlug] || EMPTY_BY_SLUG[catSlug] || { brandId: '', modelId: '', year: '' }

  const catBrands = useMemo(
    () => brands.filter((b) => b.categoryId === activeCategory?.id && b.active !== false),
    [brands, activeCategory]
  )
  const catModels = useMemo(
    () => models.filter((m) => m.categoryId === activeCategory?.id),
    [models, activeCategory]
  )
  const catVariants = useMemo(
    () => variants.filter((v) => v.categoryId === activeCategory?.id),
    [variants, activeCategory]
  )

  const switchCategory = (cat) => {
    setLocalCatId(cat.id)
    if (onCategoryChange) onCategoryChange(cat.slug)
    setErrors({})
  }

  const updateFields = (patch) => {
    setFormBySlug((prev) => ({
      ...prev,
      [catSlug]: {
        ...(prev[catSlug] || EMPTY_BY_SLUG[catSlug] || { brandId: '', modelId: '', year: '' }),
        ...patch,
      },
    }))
    setErrors((prev) => {
      const next = { ...prev }
      for (const key of Object.keys(patch)) delete next[key]
      return next
    })
  }

  const handleReset = () => {
    setFormBySlug((prev) => ({
      ...prev,
      [catSlug]: EMPTY_BY_SLUG[catSlug] || { brandId: '', modelId: '', year: '' },
    }))
    setCondition('Very Good')
    setErrors({})
  }

  const validate = () => {
    const e = {}
    if (!activeCategory) e.category = 'Please select a category.'
    if (!formValues.brandId) e.brandId = 'Please select a brand.'
    if (!formValues.modelId) e.modelId = 'Please select a model.'
    if (!formValues.year) e.year = 'Please select manufacturing year.'
    if (!condition) e.condition = 'Please choose a product condition.'

    if (catSlug === 'car') {
      const modelVars = catVariants.filter((v) => v.modelId === formValues.modelId)
      if (modelVars.length > 0 && !formValues.variantId) e.variantId = 'Please select a variant.'
      if (!formValues.fuelType) e.fuelType = 'Select fuel type.'
      if (!formValues.transmission) e.transmission = 'Select transmission.'
      if (formValues.kmDriven === '' || Number(formValues.kmDriven) < 0) {
        e.kmDriven = 'Enter valid kilometers driven.'
      } else if (Number(formValues.kmDriven) > 500000) {
        e.kmDriven = 'Kilometers must be 500,000 or less.'
      }
      if (!formValues.owners) e.owners = 'Select number of owners.'
    } else if (catSlug === 'fridge') {
      if (!formValues.fridgeType) e.fridgeType = 'Select refrigerator type.'
      if (!formValues.capacity) e.capacity = 'Select capacity.'
      if (!formValues.energyRating) e.energyRating = 'Select energy rating.'
    } else if (catSlug === 'washing-machine') {
      if (!formValues.machineType) e.machineType = 'Select machine type.'
      if (!formValues.capacity) e.capacity = 'Select capacity.'
      if (!formValues.automation) e.automation = 'Select automatic or semi automatic.'
    } else if (catSlug === 'tv') {
      if (!formValues.screenSize) e.screenSize = 'Select screen size.'
      if (!formValues.displayTech) e.displayTech = 'Select display technology.'
      if (!formValues.resolution) e.resolution = 'Select resolution.'
      if (!formValues.smartTv) e.smartTv = 'Select Smart TV option.'
    } else if (catSlug === 'mobile') {
      if (!formValues.ram) e.ram = 'Select RAM.'
      if (!formValues.storage) e.storage = 'Select storage.'
      if (!formValues.batteryHealth) e.batteryHealth = 'Select battery health.'
      if (!formValues.screenCondition) e.screenCondition = 'Select screen condition.'
      if (!formValues.bodyCondition) e.bodyCondition = 'Select body condition.'
    }

    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) {
      showToast('Please complete all required fields to calculate value.', 'error')
      return
    }

    const brand = catBrands.find((b) => b.id === formValues.brandId)
    const model = catModels.find((m) => m.id === formValues.modelId)
    const variant = catVariants.find((v) => v.id === formValues.variantId)

    let specs = {}
    if (catSlug === 'car') {
      specs = {
        variant: variant?.name || 'Standard',
        fuelType: formValues.fuelType,
        transmission: formValues.transmission,
        kmDriven: Number(formValues.kmDriven),
        owners: formValues.owners,
      }
    } else if (catSlug === 'fridge') {
      specs = {
        fridgeType: formValues.fridgeType,
        capacity: formValues.capacity,
        energyRating: formValues.energyRating,
      }
    } else if (catSlug === 'washing-machine') {
      specs = {
        machineType: formValues.machineType,
        capacity: formValues.capacity,
        automation: formValues.automation,
      }
    } else if (catSlug === 'tv') {
      specs = {
        screenSize: formValues.screenSize,
        displayTech: formValues.displayTech,
        resolution: formValues.resolution,
        smartTv: formValues.smartTv,
      }
    } else if (catSlug === 'mobile') {
      specs = {
        ram: formValues.ram,
        storage: formValues.storage,
        batteryHealth: formValues.batteryHealth,
        screenCondition: formValues.screenCondition,
        bodyCondition: formValues.bodyCondition,
      }
    }

    const result = calculateValuation({
      category: activeCategory,
      brand,
      model,
      variant,
      purpose,
      customerType,
      year: formValues.year,
      condition,
      specs,
      pricingList: pricing,
      depreciationRules,
    })

    const record = {
      id: generateValuationId(),
      categoryId: activeCategory.id,
      categoryName: activeCategory.name,
      categorySlug: activeCategory.slug,
      brandId: brand?.id || '',
      brandName: brand?.name || 'Unknown Brand',
      modelId: model?.id || '',
      modelName: model?.name || 'Unknown Model',
      year: Number(formValues.year),
      purpose,
      customerType,
      condition,
      specs,
      basePrice: result.basePrice,
      minPrice: result.minPrice,
      avgPrice: result.avgPrice,
      maxPrice: result.maxPrice,
      breakdown: result.breakdown,
      createdAt: new Date().toISOString(),
    }

    addValuation(record)
    showToast('Estimated demo valuation generated successfully!', 'success')
    navigate(`/result/${record.id}`, { state: { valuation: record } })
  }

  if (activeCategories.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-lg">
        <p className="text-slate-600 font-medium">
          No product categories are currently active. Activate a category in the Admin Dashboard.
        </p>
      </div>
    )
  }

  return (
    <div
      id="calculator"
      className="bg-white rounded-2xl border border-slate-200/90 shadow-xl overflow-hidden scroll-mt-24"
    >
      {/* Category Tabs */}
      <div className="bg-slate-900 px-3 sm:px-5 pt-3 border-b border-slate-800 overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-max" role="tablist" aria-label="Product categories">
          {activeCategories.map((cat) => {
            const active = cat.id === activeCategory?.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchCategory(cat)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-t-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 border-t-2 border-orange-500'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <CategoryIcon
                  name={cat.icon}
                  slug={cat.slug}
                  className={`h-4 w-4 ${active ? 'text-orange-500' : 'text-slate-400'}`}
                />
                {cat.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-6" noValidate>
        {/* Sell / Buy & Customer Type Controls */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-slate-200">
          {/* Purpose Tabs */}
          <div className="inline-flex rounded-xl bg-slate-100 p-1 w-full md:w-auto">
            <button
              type="button"
              onClick={() => setPurpose('sell')}
              className={`flex-1 md:flex-none inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                purpose === 'sell'
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Tag className="h-4 w-4" />
              Sell
            </button>
            <button
              type="button"
              onClick={() => setPurpose('buy')}
              className={`flex-1 md:flex-none inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                purpose === 'buy'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              Buy
            </button>
          </div>

          {/* Customer Type */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
              {purpose === 'sell' ? 'Selling:' : 'Buying:'}
            </span>
            <button
              type="button"
              onClick={() => setCustomerType('individual')}
              className={`inline-flex items-center gap-1.5 rounded-lg border-2 px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                customerType === 'individual'
                  ? 'border-orange-500 bg-orange-50 text-orange-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
              }`}
            >
              <User className="h-3.5 w-3.5" />
              {purpose === 'sell' ? 'To Individual' : 'From Individual'}
            </button>
            <button
              type="button"
              onClick={() => setCustomerType('dealer')}
              className={`inline-flex items-center gap-1.5 rounded-lg border-2 px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                customerType === 'dealer'
                  ? 'border-orange-500 bg-orange-50 text-orange-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              {purpose === 'sell' ? 'To Dealer' : 'From Dealer'}
            </button>
          </div>
        </div>

        {/* Dynamic Category Fields */}
        <div>
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="h-4 w-4 text-orange-500" />
              {activeCategory?.name} Specifications
            </h3>
            <span className="text-xs text-slate-500">All fields with * are required</span>
          </div>

          {catSlug === 'car' && (
            <CarCalculatorForm
              values={formValues}
              errors={errors}
              onChange={updateFields}
              brands={catBrands}
              models={catModels}
              variants={catVariants}
            />
          )}
          {catSlug === 'fridge' && (
            <FridgeCalculatorForm
              values={formValues}
              errors={errors}
              onChange={updateFields}
              brands={catBrands}
              models={catModels}
            />
          )}
          {catSlug === 'washing-machine' && (
            <WashingMachineCalculatorForm
              values={formValues}
              errors={errors}
              onChange={updateFields}
              brands={catBrands}
              models={catModels}
            />
          )}
          {catSlug === 'tv' && (
            <TvCalculatorForm
              values={formValues}
              errors={errors}
              onChange={updateFields}
              brands={catBrands}
              models={catModels}
            />
          )}
          {catSlug === 'mobile' && (
            <MobileCalculatorForm
              values={formValues}
              errors={errors}
              onChange={updateFields}
              brands={catBrands}
              models={catModels}
            />
          )}
        </div>

        {/* Condition Cards */}
        <ConditionCards
          value={condition}
          onChange={(val) => {
            setCondition(val)
            setErrors((prev) => ({ ...prev, condition: undefined }))
          }}
          error={errors.condition}
        />

        {/* Submit Bar */}
        <div className="pt-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Form
            </button>
            <span className="hidden lg:inline text-xs text-slate-500">
              Instant demo estimate • Saved to local history
            </span>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3 text-sm sm:text-base font-bold text-white shadow-md hover:bg-orange-600 transition-colors cursor-pointer"
          >
            Calculate Product Value
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </form>
    </div>
  )
}
