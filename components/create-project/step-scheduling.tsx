"use client"

import type { ScheduleFrequency, Schedule } from "@/types/convigent"

interface StepSchedulingProps {
  schedule: Schedule
  onScheduleChange: (schedule: Schedule) => void
}

export default function StepScheduling({ schedule, onScheduleChange }: StepSchedulingProps) {
  const frequencies: ScheduleFrequency[] = ["hourly", "daily", "weekly", "monthly", "yearly"]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Schedule Configuration</h2>
      </div>

      <div>
        <label className="block text-foreground font-bold mb-4">Frequency</label>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {frequencies.map((freq) => (
            <button
              key={freq}
              onClick={() =>
                onScheduleChange({
                  ...schedule,
                  frequency: freq,
                })
              }
              className={`p-3 border-2 rounded-lg capitalize font-medium transition-colors ${
                schedule.frequency === freq
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-border text-foreground hover:border-primary/50"
              }`}
            >
              {freq}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-foreground font-bold mb-2">Time</label>
          <input
            type="time"
            value={schedule.time}
            onChange={(e) =>
              onScheduleChange({
                ...schedule,
                time: e.target.value,
              })
            }
            className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div>
          <label className="block text-foreground font-bold mb-2">Timezone</label>
          <select
            value={schedule.timezone}
            onChange={(e) =>
              onScheduleChange({
                ...schedule,
                timezone: e.target.value,
              })
            }
            className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="Asia/Kolkata">Asia/Kolkata</option>
            <option value="Asia/Bangalore">Asia/Bangalore</option>
            <option value="UTC">UTC</option>
          </select>
        </div>
      </div>
    </div>
  )
}
