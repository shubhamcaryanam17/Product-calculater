import {
  CURRENT_SCHEMA_VERSION,
  DEFAULT_ADMIN_CREDENTIALS,
  DEFAULT_SETTINGS,
  INITIAL_BRANDS,
  INITIAL_CATEGORIES,
  INITIAL_DEPRECIATION_RULES,
  INITIAL_ENQUIRIES,
  INITIAL_MODELS,
  INITIAL_PRICING,
  INITIAL_PRODUCTS,
  INITIAL_VALUATIONS,
  INITIAL_VARIANTS,
  STORAGE_KEYS,
} from '../data/seedData'

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch (err) {
    console.warn(`Failed reading localStorage key "${key}":`, err)
    return fallback
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return { ok: true }
  } catch (err) {
    console.warn(`Failed writing localStorage key "${key}":`, err)
    return { ok: false, error: err?.message || 'Storage quota exceeded' }
  }
}

export function initializeStore() {
  const version = readStorage(STORAGE_KEYS.SCHEMA_VERSION, null)
  const ensure = (key, initial) => {
    if (window.localStorage.getItem(key) === null) {
      writeStorage(key, initial)
    }
  }

  ensure(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES)
  ensure(STORAGE_KEYS.BRANDS, INITIAL_BRANDS)
  ensure(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  ensure(STORAGE_KEYS.MODELS, INITIAL_MODELS)
  ensure(STORAGE_KEYS.VARIANTS, INITIAL_VARIANTS)
  ensure(STORAGE_KEYS.PRICING, INITIAL_PRICING)
  ensure(STORAGE_KEYS.DEPRECIATION, INITIAL_DEPRECIATION_RULES)
  ensure(STORAGE_KEYS.VALUATIONS, INITIAL_VALUATIONS)
  ensure(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES)
  ensure(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  ensure(STORAGE_KEYS.ADMIN_AUTH, DEFAULT_ADMIN_CREDENTIALS)

  if (version !== CURRENT_SCHEMA_VERSION) {
    writeStorage(STORAGE_KEYS.SCHEMA_VERSION, CURRENT_SCHEMA_VERSION)
  }
}

export function resetDemoData() {
  writeStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES)
  writeStorage(STORAGE_KEYS.BRANDS, INITIAL_BRANDS)
  writeStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  writeStorage(STORAGE_KEYS.MODELS, INITIAL_MODELS)
  writeStorage(STORAGE_KEYS.VARIANTS, INITIAL_VARIANTS)
  writeStorage(STORAGE_KEYS.PRICING, INITIAL_PRICING)
  writeStorage(STORAGE_KEYS.DEPRECIATION, INITIAL_DEPRECIATION_RULES)
  writeStorage(STORAGE_KEYS.VALUATIONS, INITIAL_VALUATIONS)
  writeStorage(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES)
  writeStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  writeStorage(STORAGE_KEYS.SCHEMA_VERSION, CURRENT_SCHEMA_VERSION)
}

export function readSession() {
  try {
    const persistent = window.localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION)
    if (persistent) return JSON.parse(persistent)
    const transient = window.sessionStorage.getItem(STORAGE_KEYS.ADMIN_SESSION)
    if (transient) return JSON.parse(transient)
    return null
  } catch {
    return null
  }
}

export function writeSession(session, rememberMe) {
  window.localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION)
  window.sessionStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION)
  const serialized = JSON.stringify(session)
  if (rememberMe) {
    window.localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, serialized)
  } else {
    window.sessionStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, serialized)
  }
}

export function clearSession() {
  window.localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION)
  window.sessionStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION)
}
