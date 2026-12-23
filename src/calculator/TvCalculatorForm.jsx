import { CATEGORY_SPEC_OPTIONS, getYearOptions } from '../data/seedData'
import { FormField, inputClass } from './FormField'

export default function TvCalculatorForm({ values, errors, onChange, brands, models }) {
  const years = getYearOptions(10)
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

      <FormField label="Screen Size" required error={errors.screenSize}>
        <select
          value={values.screenSize}
          onChange={(e) => onChange({ screenSize: e.target.value })}
          className={inputClass(errors.screenSize)}
        >
          <option value="">Select Size</option>
          {CATEGORY_SPEC_OPTIONS.screenSizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Display Technology" required error={errors.displayTech}>
        <select
          value={values.displayTech}
          onChange={(e) => onChange({ displayTech: e.target.value })}
          className={inputClass(errors.displayTech)}
        >
          <option value="">Select Technology</option>
          {CATEGORY_SPEC_OPTIONS.displayTechs.map((d) => (
            <option key={d} value={d}>
              {d}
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

      <FormField label="Resolution" required error={errors.resolution}>
        <select
          value={values.resolution}
          onChange={(e) => onChange({ resolution: e.target.value })}
          className={inputClass(errors.resolution)}
        >
          <option value="">Select Resolution</option>
          {CATEGORY_SPEC_OPTIONS.resolutions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Smart TV" required error={errors.smartTv}>
        <select
          value={values.smartTv}
          onChange={(e) => onChange({ smartTv: e.target.value })}
          className={inputClass(errors.smartTv)}
        >
          <option value="">Select Option</option>
          {CATEGORY_SPEC_OPTIONS.smartTvOptions.map((o) => (
            <option key={o} value={o}>
              {o === 'Yes' ? 'Yes — Smart TV' : 'No — Non-Smart TV'}
            </option>
          ))}
        </select>
      </FormField>
    </div>
  )
}
