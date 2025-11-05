"use client"

import { useState } from "react"
import { useConvigentStore } from "@/lib/store"
import FlowCard from "@/components/flows/flow-card"
import FlowExecutionModal from "@/components/flows/flow-execution-modal"
import type { FlowStatus, Flow } from "@/types/convigent"

type FilterStatus = FlowStatus | "all"

const filterOptions: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "draft", label: "Draft" },
  { value: "paused", label: "Paused" },
  { value: "completed", label: "Completed" },
  { value: "failed", label: "Failed" },
]

export default function FlowsPage() {
  const flows = useConvigentStore((state) => state.flows)
  const deleteFlow = useConvigentStore((state) => state.deleteFlow)
  const updateFlow = useConvigentStore((state) => state.updateFlow)
  const [filter, setFilter] = useState<FilterStatus>("all")
  const [selectedFlow, setSelectedFlow] = useState<Flow | null>(null)
  const [showExecutionModal, setShowExecutionModal] = useState(false)

  const filteredFlows = filter === "all" ? flows : flows.filter((flow) => flow.status === filter)

  const toggleFlowStatus = (flowId: string, currentStatus: FlowStatus) => {
    const newStatus: FlowStatus = currentStatus === "active" ? "paused" : "active"
    updateFlow(flowId, { status: newStatus })
  }

  const handleRunFlow = (flow: Flow) => {
    setSelectedFlow(flow)
    setShowExecutionModal(true)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="animate-smooth-enter">
        <h1 className="text-3xl font-bold text-foreground mb-2">Flows</h1>
        <p className="text-muted-foreground">Monitor and manage your active voice calling campaigns</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => setFilter(option.value)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
              filter === option.value
                ? "bg-primary text-primary-foreground shadow-lg"
                : "bg-muted border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Flows List */}
      {filteredFlows.length > 0 ? (
        <div className="space-y-4 animate-slide-up">
          {filteredFlows.map((flow) => (
            <FlowCard
              key={flow.id}
              flow={flow}
              onToggleStatus={() => toggleFlowStatus(flow.id, flow.status)}
              onDelete={() => deleteFlow(flow.id)}
              onViewLogs={() => console.log("View logs:", flow.id)}
              onRunFlow={() => handleRunFlow(flow)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted border border-border rounded-lg animate-smooth-enter">
          <h3 className="text-lg font-bold text-foreground mb-2">No flows found</h3>
          <p className="text-muted-foreground">Create a project to start running flows</p>
        </div>
      )}

      {/* Flow Execution Modal */}
      {selectedFlow && (
        <FlowExecutionModal
          flow={selectedFlow}
          isOpen={showExecutionModal}
          onClose={() => {
            setShowExecutionModal(false)
            setSelectedFlow(null)
          }}
        />
      )}
    </div>
  )
}
