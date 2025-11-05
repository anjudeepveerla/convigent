"use client"
import { useState, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useConvigentStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import ProjectCard from "@/components/projects/project-card"
import DuplicateModal from "@/components/projects/duplicate-modal"
import AssistantsSearchAndFilters from "@/components/assistants/search-and-filters"
import { Copy, Play, Lightbulb, BookOpen, Video } from "lucide-react"
import { v4 as uuidv4 } from "uuid"
import type { Project } from "@/types/convigent"
import { toast } from "@/hooks/use-toast"
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts"

export default function AssistantsPage() {
  const router = useRouter()
  const projects = useConvigentStore((state) => state.projects)
  const deleteProject = useConvigentStore((state) => state.deleteProject)
  const addProject = useConvigentStore((state) => state.addProject)
  const bulkUpdateProjects = useConvigentStore((state) => state.bulkUpdateProjects)
  const bulkDeleteProjects = useConvigentStore((state) => state.bulkDeleteProjects)
  const addActivity = useConvigentStore((state) => state.addActivity)
  const selectedAssistants = useConvigentStore((state) => state.selectedAssistants)
  const setSelectedAssistants = useConvigentStore((state) => state.setSelectedAssistants)
  const toggleAssistantSelection = useConvigentStore((state) => state.toggleAssistantSelection)
  
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [templateFilter, setTemplateFilter] = useState("all")
  const [sortBy, setSortBy] = useState("updated")
  const [duplicateModal, setDuplicateModal] = useState<{
    isOpen: boolean
    project: Project | null
  }>({
    isOpen: false,
    project: null,
  })

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onSearch: () => {
      const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement
      searchInput?.focus()
    },
    onCreate: () => {
      router.push("/dashboard/projects/create")
    },
  })

  // Filter and sort projects
  const filteredAndSortedProjects = useMemo(() => {
    let filtered = [...projects]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((p) => p.status === statusFilter)
    }

    // Template filter
    if (templateFilter !== "all") {
      filtered = filtered.filter((p) => p.template === templateFilter)
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "created":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "updated":
        default:
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      }
    })

    return filtered
  }, [projects, searchQuery, statusFilter, templateFilter, sortBy])

  const handleDuplicate = (project: Project) => {
    setDuplicateModal({
      isOpen: true,
      project,
    })
  }

  const confirmDuplicate = (newName: string) => {
    if (duplicateModal.project) {
      const duplicatedProject: Project = {
        ...duplicateModal.project,
        id: uuidv4(),
        name: newName,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      addProject(duplicatedProject)
      addActivity({
        type: "create",
        entityType: "assistant",
        entityId: duplicatedProject.id,
        entityName: duplicatedProject.name,
        userId: "user-1",
        details: `Duplicated from ${duplicateModal.project.name}`,
      })
      toast({
        title: "Assistant duplicated",
        description: `${newName} has been created successfully.`,
      })
    }
    setDuplicateModal({ isOpen: false, project: null })
  }

  const handleBulkAction = (action: string) => {
    if (selectedAssistants.length === 0) {
      toast({
        title: "No selection",
        description: "Please select at least one assistant.",
        variant: "destructive",
      })
      return
    }

    switch (action) {
      case "delete":
        if (confirm(`Delete ${selectedAssistants.length} assistant(s)?`)) {
          bulkDeleteProjects(selectedAssistants)
          selectedAssistants.forEach((id) => {
            const project = projects.find((p) => p.id === id)
            if (project) {
              addActivity({
                type: "delete",
                entityType: "assistant",
                entityId: id,
                entityName: project.name,
                userId: "user-1",
              })
            }
          })
          setSelectedAssistants([])
          toast({
            title: "Assistants deleted",
            description: `${selectedAssistants.length} assistant(s) have been deleted.`,
          })
        }
        break
      case "archive":
        bulkUpdateProjects(selectedAssistants, { status: "archived" })
        toast({
          title: "Assistants archived",
          description: `${selectedAssistants.length} assistant(s) have been archived.`,
        })
        setSelectedAssistants([])
        break
      case "activate":
        bulkUpdateProjects(selectedAssistants, { status: "active" })
        toast({
          title: "Assistants activated",
          description: `${selectedAssistants.length} assistant(s) have been activated.`,
        })
        setSelectedAssistants([])
        break
      case "export":
        const selectedProjects = projects.filter((p) => selectedAssistants.includes(p.id))
        const jsonStr = JSON.stringify(selectedProjects, null, 2)
        const blob = new Blob([jsonStr], { type: "application/json" })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `assistants-export-${new Date().toISOString()}.json`
        a.click()
        URL.revokeObjectURL(url)
        toast({
          title: "Export successful",
          description: `${selectedAssistants.length} assistant(s) exported.`,
        })
        setSelectedAssistants([])
        break
    }
  }

  const handleSelectAll = () => {
    if (selectedAssistants.length === filteredAndSortedProjects.length) {
      setSelectedAssistants([])
    } else {
      setSelectedAssistants(filteredAndSortedProjects.map((p) => p.id))
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Assistants</h1>
          <p className="text-muted-foreground">Manage your AI voice agent assistants</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="gap-2 bg-transparent"
            onClick={() => router.push("/dashboard/voice-studio")}
          >
            <Copy className="w-4 h-4" />
            Clone Voice
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Play className="w-4 h-4" />
            Run Flow
          </Button>
          <Link href="/dashboard/projects/create">
            <Button>Create Assistant</Button>
          </Link>
        </div>
      </div>

      {/* Search and Filters */}
      <AssistantsSearchAndFilters
        projects={projects}
        filteredProjects={filteredAndSortedProjects}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        templateFilter={templateFilter}
        setTemplateFilter={setTemplateFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        selectedCount={selectedAssistants.length}
        onBulkAction={handleBulkAction}
      />

      {/* Assistants Grid */}
      {filteredAndSortedProjects.length > 0 ? (
        <>
          {/* Select All */}
          {filteredAndSortedProjects.length > 0 && (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSelectAll}
                className="text-sm"
              >
                {selectedAssistants.length === filteredAndSortedProjects.length ? "Deselect All" : "Select All"}
              </Button>
              {selectedAssistants.length > 0 && (
                <span className="text-sm text-muted-foreground">
                  {selectedAssistants.length} selected
                </span>
              )}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={() => {
                  deleteProject(project.id)
                  addActivity({
                    type: "delete",
                    entityType: "assistant",
                    entityId: project.id,
                    entityName: project.name,
                    userId: "user-1",
                  })
                  toast({
                    title: "Assistant deleted",
                    description: `${project.name} has been deleted.`,
                  })
                }}
                onEdit={() => router.push(`/dashboard/projects/${project.id}/edit`)}
                onDuplicate={() => handleDuplicate(project)}
                isSelected={selectedAssistants.includes(project.id)}
                onSelect={toggleAssistantSelection}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-16 bg-muted/30 border border-border rounded-lg">
          {searchQuery || statusFilter !== "all" || templateFilter !== "all" ? (
            <>
              <h3 className="text-lg font-bold text-foreground mb-2">No assistants found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or filters
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setStatusFilter("all")
                  setTemplateFilter("all")
                }}
              >
                Clear Filters
              </Button>
            </>
          ) : (
            <>
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                  <Lightbulb className="w-10 h-10 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">No assistants yet</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Create your first AI voice agent assistant to get started. Choose from templates or build from scratch.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <Link href="/dashboard/projects/create">
                  <Button className="gap-2">
                    Create Assistant
                  </Button>
                </Link>
                <Button variant="outline" className="gap-2">
                  <BookOpen className="w-4 h-4" />
                  View Documentation
                </Button>
                <Button variant="outline" className="gap-2">
                  <Video className="w-4 h-4" />
                  Watch Tutorial
                </Button>
              </div>
              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-sm font-medium text-foreground mb-3">Quick Start Tips:</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
                  <div className="bg-background border border-border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-1">1. Choose a Template</h4>
                    <p className="text-xs text-muted-foreground">
                      Start with pre-built templates for common use cases
                    </p>
                  </div>
                  <div className="bg-background border border-border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-1">2. Configure Your Assistant</h4>
                    <p className="text-xs text-muted-foreground">
                      Set up prompts, voices, and scheduling preferences
                    </p>
                  </div>
                  <div className="bg-background border border-border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-1">3. Upload Contacts</h4>
                    <p className="text-xs text-muted-foreground">
                      Import your contact list via CSV file
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Duplicate Modal */}
      {duplicateModal.project && (
        <DuplicateModal
          isOpen={duplicateModal.isOpen}
          originalName={duplicateModal.project.name}
          onClose={() => setDuplicateModal({ isOpen: false, project: null })}
          onConfirm={confirmDuplicate}
        />
      )}
    </div>
  )
}
