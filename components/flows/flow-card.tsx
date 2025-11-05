"use client"

import { format } from "date-fns"
import { MoreVertical, Play, Pause, Trash2, FileText, Zap } from "lucide-react"
import type { Flow } from "@/types/convigent"
import { useState } from "react"

interface FlowCardProps {
  flow: Flow
  onToggleStatus: () => void
  onDelete: () => void
  onViewLogs: () => void
  onRunFlow: () => void
}

export default function FlowCard({ flow, onToggleStatus, onDelete, onViewLogs, onRunFlow }: FlowCardProps) {
  const [showMenu, setShowMenu] = useState(false)

  const statusColors = {
    active: "bg-green-500/20 text-green-700 dark:text-green-400",
    paused: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400",
    draft: "bg-gray-500/20 text-gray-700 dark:text-gray-400",
    completed: "bg-blue-500/20 text-blue-700 dark:text-blue-400",
    failed: "bg-red-500/20 text-red-700 dark:text-red-400",
  }

  const lastLog = flow.logs[flow.logs.length - 1]

  return (
    <div className="bg-muted border border-border rounded-lg p-6 hover:border-primary/50 transition-all group hover:shadow-lg">
      <div className="flex items-start justify-between">
        {/* Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <h3 className="font-bold text-lg text-foreground">{flow.name}</h3>
            <span className={`px-3 py-1 text-xs font-medium rounded-full ${statusColors[flow.status]}`}>
              {flow.status.charAt(0).toUpperCase() + flow.status.slice(1)}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <p className="text-xs text-muted-foreground">Model</p>
              <p className="text-sm font-medium text-foreground uppercase">{flow.model}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Schedule</p>
              <p className="text-sm font-medium text-foreground capitalize">{flow.schedule.frequency}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Last Run</p>
              <p className="text-sm font-medium text-foreground">
                {flow.lastRun ? format(flow.lastRun, "MMM d, HH:mm") : "Never"}
              </p>
            </div>
            {lastLog && (
              <div>
                <p className="text-xs text-muted-foreground">Calls</p>
                <p className="text-sm font-medium text-foreground">{lastLog.callCount}</p>
              </div>
            )}
          </div>

          {/* Recent Activity */}
          {lastLog && (
            <div className="text-xs text-muted-foreground">
              Last run: {lastLog.callCount} calls in {(lastLog.duration / 1000).toFixed(1)}s -{" "}
              {lastLog.status === "success" ? "✓ Success" : "✗ " + lastLog.status}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onRunFlow}
            className={`p-2 rounded-lg transition-colors opacity-0 group-hover:opacity-100 text-primary hover:bg-primary/10`}
            title="Run demo flow"
          >
            <Zap className="w-4 h-4" />
          </button>

          <button
            onClick={onToggleStatus}
            className={`p-2 rounded-lg transition-colors opacity-0 group-hover:opacity-100 ${
              flow.status === "active"
                ? "text-yellow-600 hover:bg-yellow-500/20"
                : "text-green-600 hover:bg-green-500/20"
            }`}
            title={flow.status === "active" ? "Pause flow" : "Resume flow"}
          >
            {flow.status === "active" ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={onViewLogs}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-background rounded-lg transition-colors opacity-0 group-hover:opacity-100"
            title="View logs"
          >
            <FileText className="w-4 h-4" />
          </button>
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-background rounded-lg transition-colors opacity-0 group-hover:opacity-100"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            {showMenu && (
              <div className="absolute right-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-10">
                <button
                  onClick={() => {
                    onDelete()
                    setShowMenu(false)
                  }}
                  className="w-full px-4 py-2 text-sm text-destructive hover:bg-muted text-left flex items-center gap-2 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
