import { CATEGORY_SPEC_OPTIONS, getYearOptions } from '../data/seedData'
import { FormField, inputClass } from './FormField'

export default function WashingMachineCalculatorForm({ values, errors, onChange, brands, models }) {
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

      <FormField label="Machine Type" required error={errors.machineType}>
        <select
          value={values.machineType}
          onChange={(e) => onChange({ machineType: e.target.value })}
          className={inputClass(errors.machineType)}
        >
          <option value="">Select Machine Type</option>
          {CATEGORY_SPEC_OPTIONS.machineTypes.map((t) => (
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
          {CATEGORY_SPEC_OPTIONS.machineCapacities.map((c) => (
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

      <FormField label="Automatic / Semi Automatic" required error={errors.automation}>
        <select
          value={values.automation}
          onChange={(e) => onChange({ automation: e.target.value })}
          className={inputClass(errors.automation)}
        >
          <option value="">Select Option</option>
          {CATEGORY_SPEC_OPTIONS.automationTypes.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </FormField>
    </div>
  )
}
