import { CATEGORY_SPEC_OPTIONS, getYearOptions } from '../data/seedData'
import { FormField, inputClass } from './FormField'

export default function CarCalculatorForm({
  values,
  errors,
  onChange,
  brands,
  models,
  variants,
}) {
  const years = getYearOptions(15)
  const filteredModels = models.filter((m) => m.brandId === values.brandId)
  const filteredVariants = variants.filter((v) => v.modelId === values.modelId)

  const handleVariantChange = (variantId) => {
    const picked = filteredVariants.find((v) => v.id === variantId)
    onChange({
      variantId,
      ...(picked?.fuelType ? { fuelType: picked.fuelType } : {}),
      ...(picked?.transmission ? { transmission: picked.transmission } : {}),
    })
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <FormField label="Brand" required error={errors.brandId}>
        <select
          value={values.brandId}
          onChange={(e) => onChange({ brandId: e.target.value, modelId: '', variantId: '' })}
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
          onChange={(e) => onChange({ modelId: e.target.value, variantId: '' })}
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

      <FormField label="Variant" required={filteredVariants.length > 0} error={errors.variantId}>
        <select
          value={values.variantId}
          onChange={(e) => handleVariantChange(e.target.value)}
          disabled={!values.modelId}
          className={`${inputClass(errors.variantId)} disabled:bg-slate-100 disabled:text-slate-400`}
        >
          <option value="">
            {!values.modelId
              ? 'Select Model First'
              : filteredVariants.length === 0
                ? 'Standard Variant'
                : 'Select Variant'}
          </option>
          {filteredVariants.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Fuel Type" required error={errors.fuelType}>
        <select
          value={values.fuelType}
          onChange={(e) => onChange({ fuelType: e.target.value })}
          className={inputClass(errors.fuelType)}
        >
          <option value="">Select Fuel Type</option>
          {CATEGORY_SPEC_OPTIONS.fuelTypes.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Transmission" required error={errors.transmission}>
        <select
          value={values.transmission}
          onChange={(e) => onChange({ transmission: e.target.value })}
          className={inputClass(errors.transmission)}
        >
          <option value="">Select Transmission</option>
          {CATEGORY_SPEC_OPTIONS.transmissions.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Kilometers Driven" required error={errors.kmDriven}>
        <input
          type="number"
          min="0"
          max="500000"
          step="500"
          placeholder="e.g. 32000"
          value={values.kmDriven}
          onChange={(e) => onChange({ kmDriven: e.target.value })}
          className={inputClass(errors.kmDriven)}
        />
      </FormField>

      <FormField label="Number of Owners" required error={errors.owners}>
        <select
          value={values.owners}
          onChange={(e) => onChange({ owners: e.target.value })}
          className={inputClass(errors.owners)}
        >
          <option value="">Select Owners</option>
          {CATEGORY_SPEC_OPTIONS.owners.map((o) => (
            <option key={o} value={o}>
              {o === '1' ? '1st Owner' : o === '2' ? '2nd Owner' : o === '3' ? '3rd Owner' : '4+ Owners'}
            </option>
          ))}
        </select>
      </FormField>
    </div>
  )
}
