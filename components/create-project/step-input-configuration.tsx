"use client"

import { useState } from "react"
import { Upload, X } from "lucide-react"
import { FieldHint } from "@/components/ui/field-hint"

interface StepInputConfigurationProps {
  systemPrompt: string
  knowledgeBase: any[]
  onSystemPromptChange: (prompt: string) => void
  onKnowledgeBaseChange: (files: any[]) => void
}

export default function StepInputConfiguration({
  systemPrompt,
  knowledgeBase,
  onSystemPromptChange,
  onKnowledgeBaseChange,
}: StepInputConfigurationProps) {
  const [error, setError] = useState("")

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const validFiles = files.filter((file) => {
      const validTypes = ["application/pdf", "text/plain", "text/csv", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]
      const maxSize = 10 * 1024 * 1024 // 10MB
      
      if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|txt|csv|docx)$/i)) {
        setError(`Invalid file type: ${file.name}. Supported: PDF, TXT, CSV, DOCX`)
        return false
      }
      
      if (file.size > maxSize) {
        setError(`File too large: ${file.name}. Maximum size: 10MB`)
        return false
      }
      
      return true
    })

    if (validFiles.length > 0) {
      setError("")
      onKnowledgeBaseChange([...knowledgeBase, ...validFiles.map((f) => ({ name: f.name, size: f.size, type: f.type }))])
    }
  }

  const handleRemoveFile = (index: number) => {
    onKnowledgeBaseChange(knowledgeBase.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-2xl font-bold text-foreground">Knowledge Base</h2>
          <FieldHint hint="Upload documents that contain information your agent should reference during conversations. PDFs, text files, CSVs, and Word documents are supported." />
        </div>
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer relative">
          <input
            type="file"
            multiple
            accept=".pdf,.txt,.csv,.docx"
            onChange={handleFileUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-muted-foreground mb-1">Click or drag and drop files here</p>
          <p className="text-xs text-muted-foreground">Supports PDF, TXT, CSV, DOCX (Max 10MB per file)</p>
        </div>
        {error && (
          <div className="mt-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
            {error}
          </div>
        )}
        {knowledgeBase.length > 0 && (
          <div className="mt-4 space-y-2">
            {knowledgeBase.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-background border border-border rounded-lg"
              >
                <span className="text-sm text-foreground">{file.name}</span>
                <button
                  onClick={() => handleRemoveFile(idx)}
                  className="text-sm text-destructive hover:text-destructive/80 flex items-center gap-1"
                >
                  <X className="w-4 h-4" />
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <label className="block text-foreground font-bold">System Prompt</label>
          <FieldHint hint="Define your agent's personality, behavior, and instructions. Be specific about tone, response style, and what information to collect or provide." />
        </div>
        <textarea
          value={systemPrompt}
          onChange={(e) => {
            if (e.target.value.length <= 2000) {
              onSystemPromptChange(e.target.value)
            }
          }}
          placeholder="Enter your agent's instructions, personality, and guidelines..."
          className={`w-full h-32 p-4 bg-background border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 resize-none ${
            systemPrompt.length >= 1900 ? "border-warning focus:ring-warning/50" : "border-border focus:ring-primary/50"
          }`}
          maxLength={2000}
        />
        <div className="flex items-center justify-between mt-2">
          <p className={`text-xs ${systemPrompt.length >= 1900 ? "text-warning" : "text-muted-foreground"}`}>
            {systemPrompt.length} / 2000 characters
          </p>
          {systemPrompt.length === 0 && (
            <p className="text-xs text-muted-foreground">System prompt is required</p>
          )}
        </div>
      </div>
    </div>
  )
}
