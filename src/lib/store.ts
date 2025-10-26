import { create } from 'zustand'

export interface SessionState {
  id: string
  letterType: string
  content: string
  reflection?: string
  createdAt: Date
}

interface Store {
  currentSession: SessionState | null
  setCurrentSession: (session: SessionState | null) => void
}

export const useStore = create<Store>((set) => ({
  currentSession: null,
  setCurrentSession: (session) => set({ currentSession: session }),
}))
