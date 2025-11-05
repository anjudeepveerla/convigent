"use client"

import { useState, useEffect } from "react"
import { X, Phone, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Flow } from "@/types/convigent"

interface FlowExecutionModalProps {
  flow: Flow
  isOpen: boolean
  onClose: () => void
}

export default function FlowExecutionModal({ flow, isOpen, onClose }: FlowExecutionModalProps) {
  const [isRunning, setIsRunning] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [executionTime, setExecutionTime] = useState(0)
  const [callCount, setCallCount] = useState(0)
  const [successRate, setSuccessRate] = useState(0)

  useEffect(() => {
    if (!isRunning || !isOpen) return

    const interval = setInterval(() => {
      setExecutionTime((t) => t + 1)

      // Simulate call execution
      if (executionTime % 2 === 0 && callCount < 50) {
        setCallCount((c) => c + 1)
        setSuccessRate(Math.min(95 + Math.random() * 5, 99))
      }

      // Auto-complete after 10 seconds
      if (executionTime >= 10) {
        setIsRunning(false)
        setIsCompleted(true)
        clearInterval(interval)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, executionTime, callCount, isOpen])

  const handleStartExecution = () => {
    setIsRunning(true)
    setExecutionTime(0)
    setCallCount(0)
    setSuccessRate(0)
    setIsCompleted(false)
  }

  const handleClose = () => {
    setIsRunning(false)
    setIsCompleted(false)
    setExecutionTime(0)
    setCallCount(0)
    setSuccessRate(0)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-background border border-border rounded-2xl shadow-2xl overflow-hidden animate-smooth-enter">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Running Demo Flow</h2>
          <p className="text-muted-foreground mb-8">{flow.name}</p>

          {/* Status Cards */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div
              className={`bg-muted border-2 rounded-lg p-4 text-center transition-all ${
                isRunning ? "border-primary/50 bg-primary/5" : "border-border"
              }`}
            >
              <Clock className="w-5 h-5 mx-auto mb-2 text-muted-foreground" />
              <p className="text-xs text-muted-foreground mb-1">Duration</p>
              <p className="text-2xl font-bold text-foreground">{executionTime}s</p>
            </div>

            <div
              className={`bg-muted border-2 rounded-lg p-4 text-center transition-all ${
                callCount > 0 ? "border-primary/50 bg-primary/5" : "border-border"
              }`}
            >
              <Phone className="w-5 h-5 mx-auto mb-2 text-muted-foreground" />
              <p className="text-xs text-muted-foreground mb-1">Calls Made</p>
              <p className="text-2xl font-bold text-foreground">{callCount}</p>
            </div>

            <div
              className={`bg-muted border-2 rounded-lg p-4 text-center transition-all ${
                successRate > 0 ? "border-success/50 bg-success/5" : "border-border"
              }`}
            >
              <CheckCircle className="w-5 h-5 mx-auto mb-2 text-muted-foreground" />
              <p className="text-xs text-muted-foreground mb-1">Success Rate</p>
              <p className="text-2xl font-bold text-success">{successRate.toFixed(1)}%</p>
            </div>
          </div>

          {/* Progress Animation */}
          <div className="bg-background border border-border rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium text-foreground">Execution Progress</p>
              <span className="text-xs text-muted-foreground">{Math.min(executionTime * 10, 100)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-success rounded-full transition-all duration-300"
                style={{ width: `${Math.min(executionTime * 10, 100)}%` }}
              />
            </div>
          </div>

          {/* Completion Message */}
          {isCompleted && (
            <div className="bg-success/10 border border-success/30 rounded-lg p-6 mb-8 animate-slide-up">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0" />
                <div>
                  <p className="font-bold text-success">Demo Flow Completed Successfully!</p>
                  <p className="text-sm text-success/80 mt-1">
                    Made {callCount} successful calls with {successRate.toFixed(1)}% success rate in {executionTime}{" "}
                    seconds.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            {!isRunning && !isCompleted ? (
              <Button onClick={handleStartExecution} className="flex-1 gap-2">
                <Phone className="w-4 h-4" />
                Start Demo Execution
              </Button>
            ) : isRunning ? (
              <Button onClick={() => setIsRunning(false)} variant="destructive" className="flex-1">
                Stop Execution
              </Button>
            ) : (
              <>
                <Button onClick={handleStartExecution} className="flex-1 gap-2">
                  <Phone className="w-4 h-4" />
                  Run Again
                </Button>
                <Button onClick={handleClose} variant="outline" className="flex-1 bg-transparent">
                  Close
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
