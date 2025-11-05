// Mock data for development
import type { Project, Flow, Voice } from "@/types/convigent"

export const mockVoices: Voice[] = [
  {
    id: "voice-1",
    name: "Raj - Hindi",
    type: "neural",
    language: "hi",
    isCustom: false,
    createdAt: new Date(),
  },
  {
    id: "voice-2",
    name: "Priya - Tamil",
    type: "neural",
    language: "ta",
    isCustom: false,
    createdAt: new Date(),
  },
  {
    id: "voice-3",
    name: "Arjun - Telugu",
    type: "neural",
    language: "te",
    isCustom: false,
    createdAt: new Date(),
  },
  {
    id: "voice-4",
    name: "Divya - Kannada",
    type: "neural",
    language: "kn",
    isCustom: false,
    createdAt: new Date(),
  },
]

export const mockProjects: Project[] = [
  {
    id: "proj-1",
    userId: "user-1",
    name: "Sales Lead Generator",
    template: "sales-agent",
    model: "gpt-4",
    temperature: 0.7,
    voice: mockVoices[0],
    knowledgeBase: [],
    systemPrompt: "You are a professional sales agent helping to qualify leads and schedule demos.",
    schedule: {
      frequency: "daily",
      time: "09:00",
      timezone: "Asia/Kolkata",
    },
    status: "active",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(),
  },
  {
    id: "proj-2",
    userId: "user-1",
    name: "Customer Feedback Bot",
    template: "feedback-collection",
    model: "gpt-3.5-turbo",
    temperature: 0.5,
    voice: mockVoices[1],
    knowledgeBase: [],
    systemPrompt: "Collect structured feedback from customers about their experience.",
    schedule: {
      frequency: "daily",
      time: "18:00",
      timezone: "Asia/Kolkata",
    },
    status: "active",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(),
  },
]

export const mockFlows: Flow[] = [
  {
    id: "flow-1",
    projectId: "proj-1",
    name: "Daily Lead Calls",
    model: "gpt-4",
    schedule: {
      frequency: "daily",
      time: "09:00",
      timezone: "Asia/Kolkata",
    },
    status: "active",
    lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000),
    logs: [
      {
        id: "log-1",
        timestamp: new Date(),
        status: "success",
        duration: 3500,
        callCount: 45,
        message: "Successfully completed 45 calls",
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]
