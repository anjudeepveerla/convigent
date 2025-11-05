"use client"

import { useState, useRef } from "react"
import { Upload, File, X, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface StepContactsUploadProps {
  contactsFile: File | null
  onContactsFileChange: (file: File | null) => void
}

export default function StepContactsUpload({
  contactsFile,
  onContactsFileChange,
}: StepContactsUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type === "text/csv" || file.name.endsWith(".csv")) {
        onContactsFileChange(file)
      } else {
        alert("Please upload a CSV file")
      }
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      if (file.type === "text/csv" || file.name.endsWith(".csv")) {
        onContactsFileChange(file)
      } else {
        alert("Please upload a CSV file")
      }
    }
  }

  const handleRemoveFile = () => {
    onContactsFileChange(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i]
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Upload Contacts File</h2>
        <p className="text-muted-foreground">
          Upload a CSV file containing your contact list. The file should include columns for phone numbers and any additional contact information.
        </p>
      </div>

      {!contactsFile ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
            dragActive
              ? "border-primary bg-primary/5 border-solid"
              : "border-border hover:border-primary/50 hover:bg-muted/50"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileSelect}
            className="hidden"
          />
          <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-medium text-foreground mb-2">
            Drag and drop your CSV file here
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            or click to browse from your computer
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            className="gap-2"
          >
            <Upload className="w-4 h-4" />
            Select File
          </Button>
          <p className="text-xs text-muted-foreground mt-4">
            Supported format: CSV (Comma-separated values)
          </p>
        </div>
      ) : (
        <div className="border border-border rounded-lg p-6 bg-muted/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <File className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-foreground truncate">{contactsFile.name}</h4>
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                </div>
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(contactsFile.size)}
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleRemoveFile}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>
      )}

      <div className="bg-muted/50 border border-border rounded-lg p-4">
        <h4 className="text-sm font-medium text-foreground mb-2">CSV Format Requirements:</h4>
        <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
          <li>First row should contain column headers</li>
          <li>Required column: phone_number (with country code)</li>
          <li>Optional columns: name, email, custom_fields</li>
          <li>Maximum file size: 10MB</li>
        </ul>
      </div>
    </div>
  )
}

