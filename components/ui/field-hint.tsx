"use client"

import { Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

interface FieldHintProps {
  hint: string
}

export function FieldHint({ hint }: FieldHintProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button type="button" className="inline-flex items-center justify-center w-4 h-4 text-muted-foreground hover:text-foreground transition-colors">
          <Info className="w-3 h-3" />
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p className="max-w-xs">{hint}</p>
      </TooltipContent>
    </Tooltip>
  )
}

