import { CATEGORY_SPEC_OPTIONS, getYearOptions } from '../data/seedData'
import { FormField, inputClass } from './FormField'

export default function MobileCalculatorForm({ values, errors, onChange, brands, models }) {
  const years = getYearOptions(8)
  const filteredModels = models.filter((m) => m.brandId === values.brandId)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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

      <FormField label="RAM" required error={errors.ram}>
        <select
          value={values.ram}
          onChange={(e) => onChange({ ram: e.target.value })}
          className={inputClass(errors.ram)}
        >
          <option value="">Select RAM</option>
          {CATEGORY_SPEC_OPTIONS.ramOptions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Storage" required error={errors.storage}>
        <select
          value={values.storage}
          onChange={(e) => onChange({ storage: e.target.value })}
          className={inputClass(errors.storage)}
        >
          <option value="">Select Storage</option>
          {CATEGORY_SPEC_OPTIONS.storageOptions.map((s) => (
            <option key={s} value={s}>
              {s}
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

      <FormField label="Battery Health" required error={errors.batteryHealth}>
        <select
          value={values.batteryHealth}
          onChange={(e) => onChange({ batteryHealth: e.target.value })}
          className={inputClass(errors.batteryHealth)}
        >
          <option value="">Select Battery Health</option>
          {CATEGORY_SPEC_OPTIONS.batteryHealthOptions.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Screen Condition" required error={errors.screenCondition}>
        <select
          value={values.screenCondition}
          onChange={(e) => onChange({ screenCondition: e.target.value })}
          className={inputClass(errors.screenCondition)}
        >
          <option value="">Select Screen Condition</option>
          {CATEGORY_SPEC_OPTIONS.screenConditions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Body Condition" required error={errors.bodyCondition}>
        <select
          value={values.bodyCondition}
          onChange={(e) => onChange({ bodyCondition: e.target.value })}
          className={inputClass(errors.bodyCondition)}
        >
          <option value="">Select Body Condition</option>
          {CATEGORY_SPEC_OPTIONS.bodyConditions.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </FormField>
    </div>
  )
}
