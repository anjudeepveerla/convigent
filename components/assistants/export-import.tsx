"use client"

import { useState } from "react"
import { Upload, Download, FileJson, FileSpreadsheet } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useConvigentStore } from "@/lib/store"
import { toast } from "@/hooks/use-toast"
import type { Project } from "@/types/convigent"

export function ExportImportSection() {
  const { projects, setProjects, addActivity } = useConvigentStore()
  const [importDialogOpen, setImportDialogOpen] = useState(false)

  const handleExport = (format: "json" | "csv") => {
    if (projects.length === 0) {
      toast({
        title: "No assistants to export",
        description: "Create some assistants first.",
        variant: "destructive",
      })
      return
    }

    if (format === "json") {
      const jsonStr = JSON.stringify(projects, null, 2)
      const blob = new Blob([jsonStr], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `assistants-export-${new Date().toISOString()}.json`
      a.click()
      URL.revokeObjectURL(url)
      toast({
        title: "Export successful",
        description: `${projects.length} assistant(s) exported as JSON.`,
      })
    } else {
      // CSV export
      const headers = ["Name", "Template", "Model", "Status", "Created", "Updated"]
      const rows = projects.map((p) => [
        p.name,
        p.template,
        p.model,
        p.status,
        new Date(p.createdAt).toLocaleDateString(),
        new Date(p.updatedAt).toLocaleDateString(),
      ])
      const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n")
      const blob = new Blob([csv], { type: "text/csv" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `assistants-export-${new Date().toISOString()}.csv`
      a.click()
      URL.revokeObjectURL(url)
      toast({
        title: "Export successful",
        description: `${projects.length} assistant(s) exported as CSV.`,
      })
    }
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string)
        const importedProjects: Project[] = Array.isArray(json) ? json : [json]
        
        // Validate and add projects
        importedProjects.forEach((project) => {
          // Add imported projects with new IDs
          const newProject: Project = {
            ...project,
            id: `imported-${Date.now()}-${Math.random()}`,
            createdAt: new Date(),
            updatedAt: new Date(),
          }
          const store = useConvigentStore.getState()
          store.addProject(newProject)
          store.addActivity({
            type: "create",
            entityType: "assistant",
            entityId: newProject.id,
            entityName: newProject.name,
            userId: "user-1",
            details: "Imported from file",
          })
        })

        toast({
          title: "Import successful",
          description: `${importedProjects.length} assistant(s) imported successfully.`,
        })
        setImportDialogOpen(false)
      } catch (error) {
        toast({
          title: "Import failed",
          description: "Invalid file format. Please upload a valid JSON file.",
          variant: "destructive",
        })
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="flex items-center gap-3">
      <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="gap-2">
            <Upload className="w-4 h-4" />
            Import
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Import Assistants</DialogTitle>
            <DialogDescription>
              Upload a JSON file containing assistant configurations.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
                id="import-file"
              />
              <label
                htmlFor="import-file"
                className="cursor-pointer flex flex-col items-center gap-2"
              >
                <Upload className="w-8 h-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Click to select JSON file</p>
              </label>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <div className="flex gap-2">
        <Button
          variant="outline"
          className="gap-2"
          onClick={() => handleExport("json")}
        >
          <FileJson className="w-4 h-4" />
          Export JSON
        </Button>
        <Button
          variant="outline"
          className="gap-2"
          onClick={() => handleExport("csv")}
        >
          <FileSpreadsheet className="w-4 h-4" />
          Export CSV
        </Button>
      </div>
    </div>
  )
}

