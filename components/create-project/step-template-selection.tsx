"use client"

import type { ProjectTemplate } from "@/types/convigent"

const templates: { id: ProjectTemplate; name: string; description: string }[] = [
  {
    id: "sales-agent",
    name: "Sales Agent",
    description: "Qualify leads and schedule demos",
  },
  {
    id: "feedback-collection",
    name: "Feedback Collection",
    description: "Gather customer feedback systematically",
  },
  {
    id: "appointment-booking",
    name: "Appointment Booking",
    description: "Schedule meetings automatically",
  },
  {
    id: "lead-qualification",
    name: "Lead Qualification",
    description: "Qualify inbound leads efficiently",
  },
  {
    id: "customer-support",
    name: "Customer Support",
    description: "Provide 24/7 customer assistance",
  },
  {
    id: "survey-bot",
    name: "Survey Bot",
    description: "Conduct voice surveys at scale",
  },
  {
    id: "blank",
    name: "Build Custom",
    description: "Start with a blank template",
  },
]

interface StepTemplateSelectionProps {
  value: ProjectTemplate
  onChange: (template: ProjectTemplate) => void
}

export default function StepTemplateSelection({ value, onChange }: StepTemplateSelectionProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Select a Template</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onChange(template.id)}
            className={`p-4 border-2 rounded-lg text-left transition-colors ${
              value === template.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
            }`}
          >
            <h3 className="font-bold text-foreground">{template.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
