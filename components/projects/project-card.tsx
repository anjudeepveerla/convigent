"use client"

import { format } from "date-fns"
import { MoreVertical, Edit, Trash2, Copy, Play, Pause, FileText, CheckSquare, Square } from "lucide-react"
import type { Project } from "@/types/convigent"
import { useState } from "react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"

interface ProjectCardProps {
  project: Project
  onEdit: () => void
  onDelete: () => void
  onDuplicate: () => void
  isSelected?: boolean
  onSelect?: (id: string) => void
}

export default function ProjectCard({ 
  project, 
  onEdit, 
  onDelete, 
  onDuplicate,
  isSelected = false,
  onSelect,
}: ProjectCardProps) {
  const [showMenu, setShowMenu] = useState(false)

  const statusColor = {
    active: "bg-green-500/20 text-green-700 dark:text-green-400",
    draft: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400",
    archived: "bg-gray-500/20 text-gray-700 dark:text-gray-400",
  }

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "run":
        // TODO: Implement run flow
        break
      case "pause":
        // TODO: Implement pause flow
        break
      case "logs":
        // TODO: Show logs
        break
    }
    setShowMenu(false)
  }

  return (
    <div className={`bg-muted border rounded-lg p-6 transition-all group relative ${
      isSelected ? "border-primary ring-2 ring-primary/20" : "border-border hover:border-primary/50"
    }`}>
      {/* Selection Checkbox */}
      {onSelect && (
        <div className="absolute top-4 left-4 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onSelect(project.id)
            }}
            className="p-1 rounded hover:bg-background transition-colors"
          >
            {isSelected ? (
              <CheckSquare className="w-5 h-5 text-primary" />
            ) : (
              <Square className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className={`flex-1 ${onSelect ? "ml-8" : ""}`}>
          <h3 className="font-bold text-foreground text-lg mb-1">{project.name}</h3>
          <p className="text-sm text-muted-foreground">Created {format(project.createdAt, "MMM d, yyyy")}</p>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-background rounded transition-colors opacity-0 group-hover:opacity-100"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          {showMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
              <div className="absolute right-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-20 min-w-[160px]">
                {/* Quick Actions */}
                <div className="p-2 border-b border-border">
                  <div className="flex gap-1">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleQuickAction("run")}
                          className="flex-1 h-8"
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Run Flow</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleQuickAction("pause")}
                          className="flex-1 h-8"
                        >
                          <Pause className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Pause</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleQuickAction("logs")}
                          className="flex-1 h-8"
                        >
                          <FileText className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>View Logs</TooltipContent>
                    </Tooltip>
                  </div>
                </div>
                
                {/* Menu Items */}
                <button
                  onClick={() => {
                    onEdit()
                    setShowMenu(false)
                  }}
                  className="w-full px-4 py-2 text-sm text-foreground hover:bg-muted text-left flex items-center gap-2 rounded-t"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => {
                    onDuplicate()
                    setShowMenu(false)
                  }}
                  className="w-full px-4 py-2 text-sm text-foreground hover:bg-muted text-left flex items-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  Duplicate
                </button>
                <button
                  onClick={() => {
                    onDelete()
                    setShowMenu(false)
                  }}
                  className="w-full px-4 py-2 text-sm text-destructive hover:bg-muted text-left flex items-center gap-2 rounded-b"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Template</span>
          <span className="text-foreground font-medium capitalize">{project.template.replace("-", " ")}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Model</span>
          <span className="text-foreground font-medium uppercase">{project.model}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Voice</span>
          <span className="text-foreground font-medium">{project.voice?.name || "Not selected"}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Frequency</span>
          <span className="text-foreground font-medium capitalize">{project.schedule.frequency}</span>
        </div>
      </div>

      {/* Status Badge */}
      <div className="flex items-center gap-3">
        <span className={`px-3 py-1 text-xs font-medium rounded-full ${statusColor[project.status]}`}>
          {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
        </span>
      </div>
    </div>
  )
}
