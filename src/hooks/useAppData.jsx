import { createContext, useCallback, useContext, useState } from 'react'
import {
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
import {
  clearSession,
  initializeStore,
  readSession,
  readStorage,
  resetDemoData,
  writeSession,
  writeStorage,
} from '../utils/storage'

const AppDataContext = createContext(null)

// Ensure seed data exists before initial React render
initializeStore()

function usePersistedState(key, initialValue) {
  const [state, setState] = useState(() => readStorage(key, initialValue))

  const setPersisted = useCallback(
    (updater) => {
      setState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater
        writeStorage(key, next)
        return next
      })
    },
    [key]
  )

  return [state, setPersisted, setState]
}

export function AppDataProvider({ children }) {
  const [categories, setCategories, setCategoriesRaw] = usePersistedState(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES)
  const [brands, setBrands, setBrandsRaw] = usePersistedState(STORAGE_KEYS.BRANDS, INITIAL_BRANDS)
  const [products, setProducts, setProductsRaw] = usePersistedState(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  const [models, setModels, setModelsRaw] = usePersistedState(STORAGE_KEYS.MODELS, INITIAL_MODELS)
  const [variants, setVariants, setVariantsRaw] = usePersistedState(STORAGE_KEYS.VARIANTS, INITIAL_VARIANTS)
  const [pricing, setPricing, setPricingRaw] = usePersistedState(STORAGE_KEYS.PRICING, INITIAL_PRICING)
  const [depreciationRules, setDepreciationRules, setDepreciationRaw] = usePersistedState(
    STORAGE_KEYS.DEPRECIATION,
    INITIAL_DEPRECIATION_RULES
  )
  const [valuations, setValuations, setValuationsRaw] = usePersistedState(STORAGE_KEYS.VALUATIONS, INITIAL_VALUATIONS)
  const [enquiries, setEnquiries, setEnquiriesRaw] = usePersistedState(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES)
  const [settings, setSettings, setSettingsRaw] = usePersistedState(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  const [adminCreds, setAdminCreds, setAdminCredsRaw] = usePersistedState(
    STORAGE_KEYS.ADMIN_AUTH,
    DEFAULT_ADMIN_CREDENTIALS
  )
  const [session, setSessionState] = useState(() => readSession())

  const addValuation = useCallback(
    (record) => {
      setValuations((prev) => [record, ...prev])
    },
    [setValuations]
  )

  const addEnquiry = useCallback(
    (record) => {
      setEnquiries((prev) => [record, ...prev])
    },
    [setEnquiries]
  )

  const loginAdmin = useCallback((email, password, rememberMe = false) => {
    const stored = readStorage(STORAGE_KEYS.ADMIN_AUTH, DEFAULT_ADMIN_CREDENTIALS)
    const normalizedEmail = String(email || '').trim().toLowerCase()
    if (normalizedEmail === stored.email.toLowerCase() && password === stored.passwordHash) {
      const nextSession = {
        email: stored.email,
        name: stored.name || 'Site Administrator',
        loggedInAt: new Date().toISOString(),
        rememberMe,
      }
      writeSession(nextSession, rememberMe)
      setSessionState(nextSession)
      return { ok: true, session: nextSession }
    }
    return { ok: false, error: 'Invalid admin email or password.' }
  }, [])

  const logoutAdmin = useCallback(() => {
    clearSession()
    setSessionState(null)
  }, [])

  const changeAdminPassword = useCallback(
    (currentPassword, newPassword) => {
      const stored = readStorage(STORAGE_KEYS.ADMIN_AUTH, DEFAULT_ADMIN_CREDENTIALS)
      if (currentPassword !== stored.passwordHash) {
        return { ok: false, error: 'Current password is incorrect.' }
      }
      const updated = {
        ...stored,
        passwordHash: newPassword,
        updatedAt: new Date().toISOString(),
      }
      writeStorage(STORAGE_KEYS.ADMIN_AUTH, updated)
      setAdminCredsRaw(updated)
      return { ok: true }
    },
    [setAdminCredsRaw]
  )

  const resetAllDemoData = useCallback(() => {
    resetDemoData()
    setCategoriesRaw(INITIAL_CATEGORIES)
    setBrandsRaw(INITIAL_BRANDS)
    setProductsRaw(INITIAL_PRODUCTS)
    setModelsRaw(INITIAL_MODELS)
    setVariantsRaw(INITIAL_VARIANTS)
    setPricingRaw(INITIAL_PRICING)
    setDepreciationRaw(INITIAL_DEPRECIATION_RULES)
    setValuationsRaw(INITIAL_VALUATIONS)
    setEnquiriesRaw(INITIAL_ENQUIRIES)
    setSettingsRaw(DEFAULT_SETTINGS)
  }, [
    setCategoriesRaw,
    setBrandsRaw,
    setProductsRaw,
    setModelsRaw,
    setVariantsRaw,
    setPricingRaw,
    setDepreciationRaw,
    setValuationsRaw,
    setEnquiriesRaw,
    setSettingsRaw,
  ])

  const value = {
    categories,
    setCategories,
    brands,
    setBrands,
    products,
    setProducts,
    models,
    setModels,
    variants,
    setVariants,
    pricing,
    setPricing,
    depreciationRules,
    setDepreciationRules,
    valuations,
    setValuations,
    addValuation,
    enquiries,
    setEnquiries,
    addEnquiry,
    settings,
    setSettings,
    adminCreds,
    setAdminCreds,
    session,
    isAuthenticated: Boolean(session?.email),
    loginAdmin,
    logoutAdmin,
    changeAdminPassword,
    resetAllDemoData,
  }

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}

export function useAppData() {
  const ctx = useContext(AppDataContext)
  if (!ctx) throw new Error('useAppData must be used inside AppDataProvider')
  return ctx
}
