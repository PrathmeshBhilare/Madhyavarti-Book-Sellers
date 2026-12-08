import { addDoc, collection } from 'firebase/firestore'
import { getFirebaseServices } from '@/config/firebase'
import type { Enquiry } from '@/types/domain'

export const PRIVACY_POLICY_VERSION = '2026-12-08'
const LOCAL_ENQUIRY_LOG_KEY = 'madhyavarti_local_enquiries_v1'

export interface SubmitEnquiryInput {
  type: Enquiry['type']
  name: string
  email?: string
  phone?: string
  subject: string
  message: string
  bookTitle?: string
  isbn?: string
  quantity?: number
  requestAction?: Enquiry['requestAction']
  consentGiven: boolean
}

export interface SubmitEnquiryResult {
  id: string
  mode: 'firestore' | 'local_preview'
  submittedAt: string
}

export const enquiryService = {
  async submitEnquiry(input: SubmitEnquiryInput): Promise<SubmitEnquiryResult> {
    if (!input.consentGiven) {
      throw new Error('Explicit consent is required before submitting personal details.')
    }

    const now = new Date().toISOString()
    const payload: Omit<Enquiry, 'id'> = {
      type: input.type,
      name: input.name.trim(),
      email: input.email?.trim() || '',
      phone: input.phone?.trim() || '',
      subject: input.subject.trim(),
      message: input.message.trim(),
      ...(input.bookTitle ? { bookTitle: input.bookTitle.trim() } : {}),
      ...(input.isbn ? { isbn: input.isbn.trim() } : {}),
      ...(typeof input.quantity === 'number' ? { quantity: input.quantity } : {}),
      ...(input.requestAction ? { requestAction: input.requestAction } : {}),
      consentGiven: true,
      consentTimestamp: now,
      privacyPolicyVersion: PRIVACY_POLICY_VERSION,
      status: 'new',
      createdAt: now,
      updatedAt: now,
    }

    const { db, configured } = getFirebaseServices()
    if (configured && db) {
      const docRef = await addDoc(collection(db, 'enquiries'), payload)
      return {
        id: docRef.id,
        mode: 'firestore',
        submittedAt: now,
      }
    }

    // Local preview fallback when Firebase is not yet configured in .env.local
    const localId = `ENQ-${Date.now().toString(36).toUpperCase()}`
    try {
      const existingRaw = localStorage.getItem(LOCAL_ENQUIRY_LOG_KEY)
      const existing = existingRaw ? (JSON.parse(existingRaw) as Enquiry[]) : []
      existing.unshift({ id: localId, ...payload })
      localStorage.setItem(LOCAL_ENQUIRY_LOG_KEY, JSON.stringify(existing.slice(0, 20)))
    } catch {
      // Ignore storage errors
    }

    return {
      id: localId,
      mode: 'local_preview',
      submittedAt: now,
    }
  },
}
