import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import {
  ConsentContext,
  type ConsentContextValue,
  type ConsentPreferences,
} from '@/context/useConsent'

const CONSENT_STORAGE_KEY = 'madhyavarti_cookie_preferences_v1'

const DEFAULT_PREFERENCES: ConsentPreferences = {
  essentialStorage: true,
  optionalAnalytics: false,
  marketingConsent: false,
  updatedAt: '2026-12-08T00:00:00.000Z',
}

function readPreferences(): ConsentPreferences {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return DEFAULT_PREFERENCES
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>
    return {
      essentialStorage: true,
      optionalAnalytics: Boolean(parsed.optionalAnalytics),
      marketingConsent: Boolean(parsed.marketingConsent),
      updatedAt: parsed.updatedAt || DEFAULT_PREFERENCES.updatedAt,
    }
  } catch {
    return DEFAULT_PREFERENCES
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<ConsentPreferences>(() => readPreferences())

  useEffect(() => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(preferences))
    } catch {
      // Ignore storage quota errors
    }
  }, [preferences])

  const updatePreferences = useCallback(
    (patch: Partial<Pick<ConsentPreferences, 'optionalAnalytics' | 'marketingConsent'>>) => {
      setPreferences((prev) => ({
        essentialStorage: true,
        optionalAnalytics:
          typeof patch.optionalAnalytics === 'boolean'
            ? patch.optionalAnalytics
            : prev.optionalAnalytics,
        marketingConsent:
          typeof patch.marketingConsent === 'boolean'
            ? patch.marketingConsent
            : prev.marketingConsent,
        updatedAt: new Date().toISOString(),
      }))
      toast.success('Privacy preferences updated')
    },
    [],
  )

  const withdrawAllOptionalConsent = useCallback(() => {
    setPreferences({
      essentialStorage: true,
      optionalAnalytics: false,
      marketingConsent: false,
      updatedAt: new Date().toISOString(),
    })
    toast.success('All optional consents have been withdrawn')
  }, [])

  const clearLocalBrowsingData = useCallback(() => {
    try {
      localStorage.removeItem('deccan_folio_cart_v1')
      localStorage.removeItem('madhyavarti_wishlist_v1')
      localStorage.removeItem('madhyavarti_local_enquiries_v1')
    } catch {
      // Ignore storage errors
    }
    toast.success('Local cart, wishlist, and saved enquiry cache cleared from this browser')
  }, [])

  const value = useMemo<ConsentContextValue>(
    () => ({
      preferences,
      updatePreferences,
      withdrawAllOptionalConsent,
      clearLocalBrowsingData,
    }),
    [preferences, updatePreferences, withdrawAllOptionalConsent, clearLocalBrowsingData],
  )

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
}
