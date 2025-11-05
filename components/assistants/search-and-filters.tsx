"use client"

import { useState, useMemo } from "react"
import { Search, Filter, ArrowUpDown, CheckSquare, Square, Archive, Trash2, Download, Upload } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useConvigentStore } from "@/lib/store"
import { toast } from "@/hooks/use-toast"
import type { Project } from "@/types/convigent"

interface AssistantsSearchAndFiltersProps {
  projects: Project[]
  filteredProjects: Project[]
  searchQuery: string
  setSearchQuery: (query: string) => void
  statusFilter: string
  setStatusFilter: (status: string) => void
  templateFilter: string
  setTemplateFilter: (template: string) => void
  sortBy: string
  setSortBy: (sort: string) => void
  selectedCount: number
  onBulkAction: (action: string) => void
}

export default function AssistantsSearchAndFilters({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  templateFilter,
  setTemplateFilter,
  sortBy,
  setSortBy,
  selectedCount,
  onBulkAction,
}: AssistantsSearchAndFiltersProps) {
  const templates = ["sales-agent", "feedback-collection", "appointment-booking", "lead-qualification", "customer-support", "survey-bot", "blank"]

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search assistants by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 h-12"
        />
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Status Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Status: {statusFilter === "all" ? "All" : statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setStatusFilter("all")}>All</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter("active")}>Active</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter("draft")}>Draft</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter("archived")}>Archived</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Template Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Template: {templateFilter === "all" ? "All" : templateFilter.replace("-", " ")}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setTemplateFilter("all")}>All Templates</DropdownMenuItem>
            {templates.map((template) => (
              <DropdownMenuItem key={template} onClick={() => setTemplateFilter(template)}>
                {template.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Sort */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <ArrowUpDown className="w-4 h-4" />
              Sort: {sortBy === "name" ? "Name" : sortBy === "created" ? "Created" : "Updated"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setSortBy("name")}>Name (A-Z)</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("created")}>Created Date</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("updated")}>Last Updated</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Bulk Actions */}
        {selectedCount > 0 && (
          <>
            <div className="flex-1" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  Bulk Actions ({selectedCount})
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Actions for {selectedCount} assistant(s)</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onBulkAction("archive")}>
                  <Archive className="w-4 h-4 mr-2" />
                  Archive
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onBulkAction("activate")}>
                  <CheckSquare className="w-4 h-4 mr-2" />
                  Activate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onBulkAction("delete")} className="text-destructive">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onBulkAction("export")}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </div>
    </div>
  )
}

