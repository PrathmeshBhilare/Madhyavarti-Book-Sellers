import { createContext, useContext } from 'react'

export interface ConsentPreferences {
  essentialStorage: true
  optionalAnalytics: boolean
  marketingConsent: boolean
  updatedAt: string
}

export interface ConsentContextValue {
  preferences: ConsentPreferences
  updatePreferences: (patch: Partial<Pick<ConsentPreferences, 'optionalAnalytics' | 'marketingConsent'>>) => void
  withdrawAllOptionalConsent: () => void
  clearLocalBrowsingData: () => void
}

export const ConsentContext = createContext<ConsentContextValue | null>(null)

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext)
  if (!ctx) {
    throw new Error('useConsent must be used inside ConsentProvider')
  }
  return ctx
}
