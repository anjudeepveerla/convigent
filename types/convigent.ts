// Core Types for Convigent AI Voice Agent Platform

export type LanguageCode = "hi" | "ta" | "te" | "kn" | "ml" | "bn" | "mr" | "gu"

export type ModelType = "gpt-4" | "gpt-3.5-turbo" | "claude-3" | "gemini-pro" | "llama-2"

export type VoiceType = "neural" | "standard" | "custom"

export type ProjectTemplate =
  | "sales-agent"
  | "feedback-collection"
  | "appointment-booking"
  | "lead-qualification"
  | "customer-support"
  | "survey-bot"
  | "blank"

export type ScheduleFrequency = "hourly" | "daily" | "weekly" | "monthly" | "yearly"

export type FlowStatus = "active" | "paused" | "draft" | "completed" | "failed"

export interface Project {
  id: string
  userId: string
  name: string
  template: ProjectTemplate
  model: ModelType
  temperature: number
  voice: Voice
  knowledgeBase: File[]
  systemPrompt: string
  schedule: Schedule
  status: "draft" | "active" | "archived"
  createdAt: Date
  updatedAt: Date
}

export interface Flow {
  id: string
  projectId: string
  name: string
  model: ModelType
  schedule: Schedule
  status: FlowStatus
  lastRun?: Date
  logs: FlowLog[]
  createdAt: Date
  updatedAt: Date
}

export interface Voice {
  id: string
  name: string
  type: VoiceType
  language: LanguageCode
  previewUrl?: string
  audioFile?: string // For custom voices
  isCustom: boolean
  createdAt: Date
}

export interface Schedule {
  frequency: ScheduleFrequency
  time: string // HH:mm format
  timezone: string
  dayOfWeek?: number // 0-6 for weekly
  dayOfMonth?: number // 1-31 for monthly
  date?: string // YYYY-MM-DD for yearly
}

export interface File {
  id: string
  name: string
  type: "pdf" | "txt" | "csv" | "docx"
  size: number
  uploadedAt: Date
}

export interface FlowLog {
  id: string
  timestamp: Date
  status: "success" | "error" | "in-progress"
  duration: number // milliseconds
  callCount: number
  message?: string
}

export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
  subscriptionTier: "free" | "pro" | "enterprise"
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}
