"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

interface KeyboardShortcutsProps {
  onSearch?: () => void
  onCreate?: () => void
}

export function useKeyboardShortcuts({ onSearch, onCreate }: KeyboardShortcutsProps = {}) {
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0
      const modifier = isMac ? e.metaKey : e.ctrlKey

      // Cmd/Ctrl + K - Global Search
      if (modifier && e.key === "k") {
        e.preventDefault()
        onSearch?.()
        toast({
          title: "Search",
          description: "Search functionality coming soon",
        })
      }

      // Cmd/Ctrl + N - Create New Assistant
      if (modifier && e.key === "n") {
        e.preventDefault()
        onCreate?.()
        router.push("/dashboard/projects/create")
      }

      // ? - Show shortcuts help
      if (e.key === "?" && !e.shiftKey && !modifier) {
        e.preventDefault()
        toast({
          title: "Keyboard Shortcuts",
          description: (
            <div className="space-y-1 mt-2">
              <div>⌘K / Ctrl+K - Search</div>
              <div>⌘N / Ctrl+N - New Assistant</div>
              <div>Esc - Close modals</div>
              <div>? - Show this help</div>
            </div>
          ),
          duration: 5000,
        })
      }

      // Escape - Close modals (handled by individual components)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [router, onSearch, onCreate, toast])
}
