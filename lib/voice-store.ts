import { create } from "zustand"

interface VoiceDemoStore {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export const useVoiceDemoStore = create<VoiceDemoStore>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),
}))
