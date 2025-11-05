// Zustand store for state management
import { create } from "zustand"
import type { Project, Flow, User, AuthState, Voice } from "@/types/convigent"
import { mockProjects, mockFlows } from "./mock-data"

export interface Activity {
  id: string
  type: "create" | "update" | "delete" | "call" | "flow_run"
  entityType: "assistant" | "flow" | "voice" | "call"
  entityId: string
  entityName: string
  userId: string
  timestamp: Date
  details?: string
}

export interface Template {
  id: string
  name: string
  description: string
  category: string
  project: Partial<Project>
  isPublic: boolean
  createdBy: string
  createdAt: Date
}

interface ConvigentStore {
  // Auth
  auth: AuthState
  setUser: (user: User | null) => void

  // Projects
  projects: Project[]
  setProjects: (projects: Project[]) => void
  addProject: (project: Project) => void
  updateProject: (id: string, project: Partial<Project>) => void
  deleteProject: (id: string) => void
  bulkUpdateProjects: (ids: string[], updates: Partial<Project>) => void
  bulkDeleteProjects: (ids: string[]) => void

  // Flows
  flows: Flow[]
  setFlows: (flows: Flow[]) => void
  addFlow: (flow: Flow) => void
  updateFlow: (id: string, flow: Partial<Flow>) => void
  deleteFlow: (id: string) => void

  // Voice Cloning
  customVoices: Voice[]
  saveCustomVoice: (voice: Voice) => void
  deleteCustomVoice: (id: string) => void

  // Activity Log
  activities: Activity[]
  addActivity: (activity: Omit<Activity, "id" | "timestamp">) => void

  // Templates
  templates: Template[]
  addTemplate: (template: Omit<Template, "id" | "createdAt">) => void
  deleteTemplate: (id: string) => void

  // UI State
  selectedAssistants: string[]
  setSelectedAssistants: (ids: string[]) => void
  toggleAssistantSelection: (id: string) => void
}

export const useConvigentStore = create<ConvigentStore>((set) => ({
  auth: {
    user: null,
    isLoading: false,
    isAuthenticated: false,
  },
  setUser: (user) => set((state) => ({ auth: { ...state.auth, user, isAuthenticated: !!user } })),

  projects: mockProjects,
  setProjects: (projects) => set({ projects }),
  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
  updateProject: (id, updates) =>
    set((state) => ({
      projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    })),
  deleteProject: (id) =>
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
    })),
  bulkUpdateProjects: (ids, updates) =>
    set((state) => ({
      projects: state.projects.map((p) => (ids.includes(p.id) ? { ...p, ...updates } : p)),
    })),
  bulkDeleteProjects: (ids) =>
    set((state) => ({
      projects: state.projects.filter((p) => !ids.includes(p.id)),
    })),

  flows: mockFlows,
  setFlows: (flows) => set({ flows }),
  addFlow: (flow) => set((state) => ({ flows: [...state.flows, flow] })),
  updateFlow: (id, updates) =>
    set((state) => ({
      flows: state.flows.map((f) => (f.id === id ? { ...f, ...updates } : f)),
    })),
  deleteFlow: (id) =>
    set((state) => ({
      flows: state.flows.filter((f) => f.id !== id),
    })),

  customVoices: [],
  saveCustomVoice: (voice) => set((state) => ({ customVoices: [...state.customVoices, voice] })),
  deleteCustomVoice: (id) =>
    set((state) => ({
      customVoices: state.customVoices.filter((v) => v.id !== id),
    })),

  activities: [],
  addActivity: (activity) =>
    set((state) => ({
      activities: [
        {
          ...activity,
          id: `activity-${Date.now()}-${Math.random()}`,
          timestamp: new Date(),
        },
        ...state.activities,
      ].slice(0, 100), // Keep last 100 activities
    })),

  templates: [],
  addTemplate: (template) =>
    set((state) => ({
      templates: [
        {
          ...template,
          id: `template-${Date.now()}-${Math.random()}`,
          createdAt: new Date(),
        },
        ...state.templates,
      ],
    })),
  deleteTemplate: (id) =>
    set((state) => ({
      templates: state.templates.filter((t) => t.id !== id),
    })),

  selectedAssistants: [],
  setSelectedAssistants: (ids) => set({ selectedAssistants: ids }),
  toggleAssistantSelection: (id) =>
    set((state) => ({
      selectedAssistants: state.selectedAssistants.includes(id)
        ? state.selectedAssistants.filter((selectedId) => selectedId !== id)
        : [...state.selectedAssistants, id],
    })),
}))
