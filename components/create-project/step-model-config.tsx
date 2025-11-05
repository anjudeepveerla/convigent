"use client"

import type { ModelType } from "@/types/convigent"
import { FieldHint } from "@/components/ui/field-hint"

const models: ModelType[] = ["gpt-4", "gpt-3.5-turbo", "claude-3", "gemini-pro", "llama-2"]

interface StepModelConfigProps {
  model: ModelType
  temperature: number
  onModelChange: (model: ModelType) => void
  onTemperatureChange: (temperature: number) => void
}

export default function StepModelConfig({
  model,
  temperature,
  onModelChange,
  onTemperatureChange,
}: StepModelConfigProps) {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <h2 className="text-2xl font-bold text-foreground">Select Model</h2>
          <FieldHint hint="Choose the AI model that will power your voice agent. GPT-4 offers the best quality, while GPT-3.5-turbo is more cost-effective." />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {models.map((m) => (
            <button
              key={m}
              onClick={() => onModelChange(m)}
              className={`p-4 border-2 rounded-lg text-left transition-colors font-medium uppercase ${
                model === m
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-border text-foreground hover:border-primary/50"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <label className="block text-foreground font-bold">Temperature: {temperature.toFixed(2)}</label>
          <FieldHint hint="Controls randomness. Lower (0.1-0.3) = more focused and consistent. Higher (0.7-1.0) = more creative and varied responses." />
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={temperature}
          onChange={(e) => onTemperatureChange(Number.parseFloat(e.target.value))}
          className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <p className="text-sm text-muted-foreground mt-2">
          Lower values make the model more focused and deterministic. Higher values make it more creative and random.
        </p>
      </div>
    </div>
  )
}
