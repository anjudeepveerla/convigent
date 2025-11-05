"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useConvigentStore } from "@/lib/store"
import { toast } from "@/hooks/use-toast"
import StepTemplateSelection from "@/components/create-project/step-template-selection"
import StepModelConfig from "@/components/create-project/step-model-config"
import StepInputConfiguration from "@/components/create-project/step-input-configuration"
import StepContactsUpload from "@/components/create-project/step-contacts-upload"
import StepScheduling from "@/components/create-project/step-scheduling"
import StepVoiceCloning from "@/components/create-project/step-voice-cloning"
import StepReview from "@/components/create-project/step-review"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Project, ProjectTemplate, ModelType, ScheduleFrequency } from "@/types/convigent"
import { mockVoices } from "@/lib/mock-data"

const steps = [
  { number: 1, title: "Template" },
  { number: 2, title: "Model" },
  { number: 3, title: "Configuration" },
  { number: 4, title: "Contacts" },
  { number: 5, title: "Scheduling" },
  { number: 6, title: "Voice" },
  { number: 7, title: "Review" },
]

export default function EditProjectPage() {
  const router = useRouter()
  const params = useParams()
  const projectId = params.id as string
  const { projects, updateProject, addActivity } = useConvigentStore()
  
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    template: "blank" as ProjectTemplate,
    model: "gpt-4" as ModelType,
    temperature: 0.7,
    systemPrompt: "",
    knowledgeBase: [] as any[],
    contactsFile: null as File | null,
    voice: null as any,
    schedule: {
      frequency: "daily" as ScheduleFrequency,
      time: "09:00",
      timezone: "Asia/Kolkata",
    },
  })

  // Load project data when component mounts
  useEffect(() => {
    const project = projects.find((p) => p.id === projectId)
    if (project) {
      setFormData({
        name: project.name,
        template: project.template,
        model: project.model,
        temperature: project.temperature,
        systemPrompt: project.systemPrompt,
        knowledgeBase: project.knowledgeBase || [],
        contactsFile: null, // File objects can't be serialized, so we'll set to null
        voice: project.voice || null,
        schedule: project.schedule,
      })
    }
  }, [projectId, projects])

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      toast({
        title: "Name required",
        description: "Please provide a name for your assistant.",
        variant: "destructive",
      })
      return
    }

    if (!formData.systemPrompt.trim()) {
      toast({
        title: "System prompt required",
        description: "Please provide a system prompt for your assistant.",
        variant: "destructive",
      })
      return
    }

    // Use existing voice or default
    const selectedVoice = formData.voice || mockVoices[0]
    
    updateProject(projectId, {
      name: formData.name,
      template: formData.template,
      model: formData.model,
      temperature: formData.temperature,
      voice: selectedVoice,
      knowledgeBase: formData.knowledgeBase,
      systemPrompt: formData.systemPrompt,
      schedule: formData.schedule,
      updatedAt: new Date(),
    })
    
    addActivity({
      type: "update",
      entityType: "assistant",
      entityId: projectId,
      entityName: formData.name,
      userId: "user-1",
    })

    toast({
      title: "Assistant updated",
      description: `${formData.name} has been updated successfully.`,
    })
    
    router.push("/dashboard/projects")
  }

  const project = projects.find((p) => p.id === projectId)
  if (!project) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-foreground mb-2">Assistant not found</h2>
        <p className="text-muted-foreground mb-6">The assistant you're looking for doesn't exist.</p>
        <Button onClick={() => router.push("/dashboard/projects")}>Back to Assistants</Button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Edit Assistant</h1>
        <p className="text-muted-foreground">
          Step {currentStep} of {steps.length}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8 bg-muted border border-border rounded-lg p-4">
        <div className="flex items-center gap-2">
          {steps.map((step) => (
            <div key={step.number} className="flex items-center flex-1">
              <button
                onClick={() => setCurrentStep(step.number)}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                  step.number <= currentStep ? "bg-primary text-primary-foreground" : "bg-border text-muted-foreground"
                }`}
              >
                {step.number}
              </button>
              {step.number < steps.length && (
                <div
                  className={`flex-1 h-1 mx-2 rounded transition-colors ${
                    step.number < currentStep ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-muted border border-border rounded-lg p-8 mb-8 min-h-[400px]">
        {currentStep === 1 && (
          <StepTemplateSelection
            value={formData.template}
            onChange={(template) => setFormData({ ...formData, template })}
          />
        )}
        {currentStep === 2 && (
          <StepModelConfig
            model={formData.model}
            temperature={formData.temperature}
            onModelChange={(model) => setFormData({ ...formData, model })}
            onTemperatureChange={(temperature) => setFormData({ ...formData, temperature })}
          />
        )}
        {currentStep === 3 && (
          <StepInputConfiguration
            systemPrompt={formData.systemPrompt}
            knowledgeBase={formData.knowledgeBase}
            onSystemPromptChange={(systemPrompt) => setFormData({ ...formData, systemPrompt })}
            onKnowledgeBaseChange={(knowledgeBase) => setFormData({ ...formData, knowledgeBase })}
          />
        )}
        {currentStep === 4 && (
          <StepContactsUpload
            contactsFile={formData.contactsFile}
            onContactsFileChange={(contactsFile) => setFormData({ ...formData, contactsFile })}
          />
        )}
        {currentStep === 5 && (
          <StepScheduling
            schedule={formData.schedule}
            onScheduleChange={(schedule) => setFormData({ ...formData, schedule })}
          />
        )}
        {currentStep === 6 && (
          <StepVoiceCloning voice={formData.voice} onVoiceChange={(voice) => setFormData({ ...formData, voice })} />
        )}
        {currentStep === 7 && (
          <StepReview formData={formData} onNameChange={(name) => setFormData({ ...formData, name })} />
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={handlePrev} disabled={currentStep === 1} className="gap-2 bg-transparent">
          <ChevronLeft className="w-4 h-4" />
          Previous
        </Button>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => router.push("/dashboard/projects")}>
            Cancel
          </Button>
          {currentStep === steps.length ? (
            <Button onClick={handleSubmit}>Save Changes</Button>
          ) : (
            <Button onClick={handleNext} className="gap-2">
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

