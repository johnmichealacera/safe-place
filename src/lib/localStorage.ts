const STORAGE_KEY = 'heartspace-draft'

export interface Draft {
  sessionId: string
  letterType: string
  content: string
  lastSaved: string
}

export function saveDraft(draft: Draft) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
  } catch (error) {
    console.error('Failed to save draft:', error)
  }
}

export function loadDraft(): Draft | null {
  try {
    const item = localStorage.getItem(STORAGE_KEY)
    if (!item) return null
    return JSON.parse(item) as Draft
  } catch (error) {
    console.error('Failed to load draft:', error)
    return null
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Failed to clear draft:', error)
  }
}
