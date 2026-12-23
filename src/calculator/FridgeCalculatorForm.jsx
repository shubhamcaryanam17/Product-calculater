import { CATEGORY_SPEC_OPTIONS, getYearOptions } from '../data/seedData'
import { FormField, inputClass } from './FormField'

export default function FridgeCalculatorForm({ values, errors, onChange, brands, models }) {
  const years = getYearOptions(12)
  const filteredModels = models.filter((m) => m.brandId === values.brandId)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <FormField label="Brand" required error={errors.brandId}>
        <select
          value={values.brandId}
          onChange={(e) => onChange({ brandId: e.target.value, modelId: '' })}
          className={inputClass(errors.brandId)}
        >
          <option value="">Select Brand</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Model" required error={errors.modelId}>
        <select
          value={values.modelId}
          onChange={(e) => onChange({ modelId: e.target.value })}
          disabled={!values.brandId}
          className={`${inputClass(errors.modelId)} disabled:bg-slate-100 disabled:text-slate-400`}
        >
          <option value="">{values.brandId ? 'Select Model' : 'Select Brand First'}</option>
          {filteredModels.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Refrigerator Type" required error={errors.fridgeType}>
        <select
          value={values.fridgeType}
          onChange={(e) => onChange({ fridgeType: e.target.value })}
          className={inputClass(errors.fridgeType)}
        >
          <option value="">Select Type</option>
          {CATEGORY_SPEC_OPTIONS.fridgeTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Capacity" required error={errors.capacity}>
        <select
          value={values.capacity}
          onChange={(e) => onChange({ capacity: e.target.value })}
          className={inputClass(errors.capacity)}
        >
          <option value="">Select Capacity</option>
          {CATEGORY_SPEC_OPTIONS.fridgeCapacities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Manufacturing Year" required error={errors.year}>
        <select
          value={values.year}
          onChange={(e) => onChange({ year: e.target.value })}
          className={inputClass(errors.year)}
        >
          <option value="">Select Year</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Energy Rating" required error={errors.energyRating}>
        <select
          value={values.energyRating}
          onChange={(e) => onChange({ energyRating: e.target.value })}
          className={inputClass(errors.energyRating)}
        >
          <option value="">Select Energy Rating</option>
          {CATEGORY_SPEC_OPTIONS.energyRatings.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </FormField>
    </div>
  )
}
