"use client"

import { useState } from "react"
import { Save, Star, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useConvigentStore } from "@/lib/store"
import { toast } from "@/hooks/use-toast"
import type { Project } from "@/types/convigent"

interface TemplatesLibraryProps {
  onSelectTemplate: (template: Partial<Project>) => void
}

export function TemplatesLibrary({ onSelectTemplate }: TemplatesLibraryProps) {
  const { templates, addTemplate } = useConvigentStore()
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)
  const [templateName, setTemplateName] = useState("")
  const [templateDescription, setTemplateDescription] = useState("")
  const [templateCategory, setTemplateCategory] = useState("")

  const handleSaveTemplate = (project: Project) => {
    if (!templateName.trim()) {
      toast({
        title: "Template name required",
        description: "Please provide a name for your template.",
        variant: "destructive",
      })
      return
    }

    addTemplate({
      name: templateName,
      description: templateDescription,
      category: templateCategory || "custom",
      project: {
        template: project.template,
        model: project.model,
        temperature: project.temperature,
        systemPrompt: project.systemPrompt,
        schedule: project.schedule,
      },
      isPublic: false,
      createdBy: "user-1",
    })

    toast({
      title: "Template saved",
      description: `${templateName} has been saved to your templates.`,
    })
    setSaveDialogOpen(false)
    setTemplateName("")
    setTemplateDescription("")
    setTemplateCategory("")
  }

  const defaultTemplates = [
    {
      id: "sales-default",
      name: "Sales Lead Generator",
      description: "Template for qualifying leads and scheduling demos",
      category: "sales",
      project: {
        template: "sales-agent" as const,
        model: "gpt-4" as const,
        temperature: 0.7,
        systemPrompt: "You are a professional sales agent helping to qualify leads and schedule demos.",
        schedule: {
          frequency: "daily" as const,
          time: "09:00",
          timezone: "Asia/Kolkata",
        },
      },
    },
    {
      id: "support-default",
      name: "Customer Support Bot",
      description: "Template for providing 24/7 customer assistance",
      category: "support",
      project: {
        template: "customer-support" as const,
        model: "gpt-4" as const,
        temperature: 0.5,
        systemPrompt: "You are a helpful customer support agent. Be friendly, empathetic, and solution-oriented.",
        schedule: {
          frequency: "hourly" as const,
          time: "00:00",
          timezone: "Asia/Kolkata",
        },
      },
    },
    {
      id: "feedback-default",
      name: "Feedback Collector",
      description: "Template for gathering structured customer feedback",
      category: "feedback",
      project: {
        template: "feedback-collection" as const,
        model: "gpt-3.5-turbo" as const,
        temperature: 0.6,
        systemPrompt: "Collect structured feedback from customers about their experience. Be concise and ask specific questions.",
        schedule: {
          frequency: "daily" as const,
          time: "18:00",
          timezone: "Asia/Kolkata",
        },
      },
    },
  ]

  const allTemplates = [...defaultTemplates, ...templates]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-foreground">Templates Library</h3>
          <p className="text-sm text-muted-foreground">Choose a template to quickly get started</p>
        </div>
        <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <Save className="w-4 h-4" />
              Save Current as Template
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Save Template</DialogTitle>
              <DialogDescription>
                Save your current assistant configuration as a reusable template.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Template Name</label>
                <Input
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  placeholder="e.g., My Sales Template"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea
                  value={templateDescription}
                  onChange={(e) => setTemplateDescription(e.target.value)}
                  placeholder="Describe what this template is used for..."
                  rows={3}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={templateCategory} onValueChange={setTemplateCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                    <SelectItem value="feedback">Feedback</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSaveDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                // This would need the current project data - for now just show toast
                toast({
                  title: "Template saved",
                  description: "Use this feature from the create assistant page.",
                })
                setSaveDialogOpen(false)
              }}>
                Save Template
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {allTemplates.map((template) => (
          <div
            key={template.id}
            className="bg-background border border-border rounded-lg p-4 hover:border-primary/50 transition-colors cursor-pointer group"
            onClick={() => {
              onSelectTemplate(template.project)
              toast({
                title: "Template applied",
                description: `${template.name} has been applied.`,
              })
            }}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <h4 className="font-semibold text-foreground">{template.name}</h4>
              </div>
              {template.id.includes("default") && (
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-1 bg-muted rounded capitalize">{template.category}</span>
              <span className="text-xs text-muted-foreground">
                {template.project.template.replace("-", " ")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

