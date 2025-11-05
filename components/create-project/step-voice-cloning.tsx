"use client"

import { useState } from "react"
import { mockVoices } from "@/lib/mock-data"
import { Mic } from "lucide-react"

interface StepVoiceCloningProps {
  voice: any
  onVoiceChange: (voice: any) => void
}

export default function StepVoiceCloning({ voice, onVoiceChange }: StepVoiceCloningProps) {
  const [isRecording, setIsRecording] = useState(false)

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Select or Clone Voice</h2>
      </div>

      <div>
        <label className="block text-foreground font-bold mb-4">Predefined Voices</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockVoices.map((v) => (
            <button
              key={v.id}
              onClick={() => onVoiceChange(v)}
              className={`p-4 border-2 rounded-lg text-left transition-colors ${
                voice?.id === v.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
            >
              <h3 className="font-bold text-foreground">{v.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{v.language.toUpperCase()}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-border pt-8">
        <h3 className="text-lg font-bold text-foreground mb-4">Clone Custom Voice</h3>
        <div className="space-y-4">
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`mx-auto flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                isRecording
                  ? "bg-destructive text-destructive-foreground"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
            >
              <Mic className="w-4 h-4" />
              {isRecording ? "Stop Recording" : "Start Recording"}
            </button>
            <p className="text-sm text-muted-foreground mt-3">Record at least 30 seconds of natural speech</p>
          </div>
        </div>
      </div>
    </div>
  )
}
