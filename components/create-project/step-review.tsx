"use client"

interface StepReviewProps {
  formData: any
  onNameChange: (name: string) => void
}

export default function StepReview({ formData, onNameChange }: StepReviewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Review & Launch</h2>
      </div>

      <div>
        <label className="block text-foreground font-bold mb-2">Project Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Enter project name..."
          className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      <div className="bg-background border border-border rounded-lg p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Template</p>
            <p className="font-bold text-foreground capitalize">{formData.template.replace("-", " ")}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Model</p>
            <p className="font-bold text-foreground uppercase">{formData.model}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Temperature</p>
            <p className="font-bold text-foreground">{formData.temperature.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Voice</p>
            <p className="font-bold text-foreground">{formData.voice?.name || "Not selected"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Frequency</p>
            <p className="font-bold text-foreground capitalize">{formData.schedule.frequency}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Time</p>
            <p className="font-bold text-foreground">{formData.schedule.time}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Contacts File</p>
            <p className="font-bold text-foreground">{formData.contactsFile?.name || "Not uploaded"}</p>
          </div>
        </div>

        {formData.systemPrompt && (
          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground mb-2">System Prompt</p>
            <p className="text-foreground text-sm line-clamp-3">{formData.systemPrompt}</p>
          </div>
        )}
      </div>
    </div>
  )
}
