"use client"

import { useState, useEffect, useRef } from "react"
import { useConvigentStore } from "@/lib/store"
import { mockVoices } from "@/lib/mock-data"
import { Mic, Save, Trash2, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { v4 as uuidv4 } from "uuid"

export default function VoiceStudioPage() {
  const customVoices = useConvigentStore((state) => state.customVoices)
  const saveCustomVoice = useConvigentStore((state) => state.saveCustomVoice)
  const deleteCustomVoice = useConvigentStore((state) => state.deleteCustomVoice)

  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [voiceName, setVoiceName] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("hi")
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const languages = [
    { code: "hi", name: "Hindi" },
    { code: "ta", name: "Tamil" },
    { code: "te", name: "Telugu" },
    { code: "kn", name: "Kannada" },
    { code: "ml", name: "Malayalam" },
    { code: "bn", name: "Bengali" },
    { code: "mr", name: "Marathi" },
    { code: "gu", name: "Gujarati" },
  ]

  useEffect(() => {
    // Cleanup interval on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const handleStartRecording = () => {
    setIsRecording(true)
    setRecordingTime(0)
    intervalRef.current = setInterval(() => {
      setRecordingTime((t) => {
        if (t >= 120) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
          }
          setIsRecording(false)
          return 120
        }
        return t + 1
      })
    }, 1000)
  }

  const handleStopRecording = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setIsRecording(false)
  }

  const handleSaveVoice = () => {
    if (recordingTime < 30) {
      alert("Please record at least 30 seconds of audio")
      return
    }

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    const newVoice = {
      id: uuidv4(),
      name: voiceName || `Custom Voice - ${selectedLanguage.toUpperCase()}`,
      type: "custom" as const,
      language: selectedLanguage as any,
      isCustom: true,
      createdAt: new Date(),
    }

    saveCustomVoice(newVoice)
    setIsRecording(false)
    setVoiceName("")
    setRecordingTime(0)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="animate-smooth-enter">
        <h1 className="text-3xl font-bold text-foreground mb-2">Voice Studio</h1>
        <p className="text-muted-foreground">Create and manage custom voice profiles for your projects</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recording Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-muted border border-border rounded-xl p-8 animate-slide-up">
            <h2 className="text-xl font-bold text-foreground mb-6">Record New Voice</h2>

            {/* Language Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-3">Language</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLanguage(lang.code)}
                    disabled={isRecording}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedLanguage === lang.code
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "bg-background border border-border text-foreground hover:border-primary/50"
                    } disabled:opacity-50`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Recording Area */}
            <div className="bg-background border-2 border-dashed border-primary/30 rounded-xl p-8 text-center mb-6">
              <div className="flex justify-center mb-4">
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                    isRecording ? "bg-red-500/20 animate-pulse" : "bg-primary/10"
                  }`}
                >
                  <Mic className={`w-10 h-10 ${isRecording ? "text-red-500 animate-pulse" : "text-primary"}`} />
                </div>
              </div>

              {isRecording && (
                <div className="mb-4">
                  <p className="text-2xl font-bold text-primary">{recordingTime}s</p>
                  <p className="text-xs text-muted-foreground">Minimum 30 seconds required</p>
                </div>
              )}

              <p className="text-sm text-muted-foreground mb-4">
                {isRecording ? "Recording... Speak naturally and clearly" : "Click the button below to start recording"}
              </p>

              <Button
                onClick={() => (isRecording ? handleStopRecording() : handleStartRecording())}
                className={`gap-2 ${isRecording ? "bg-red-500 hover:bg-red-600" : ""}`}
              >
                <Mic className="w-4 h-4" />
                {isRecording ? "Stop Recording" : "Start Recording"}
              </Button>
            </div>

            {/* Voice Name */}
            {recordingTime > 0 && (
              <div className="mb-6 animate-slide-up">
                <label className="block text-sm font-medium text-foreground mb-2">Voice Name (Optional)</label>
                <Input
                  placeholder="e.g., My Professional Voice"
                  value={voiceName}
                  onChange={(e) => setVoiceName(e.target.value)}
                  className="bg-background border-border"
                />
              </div>
            )}

            {/* Save Button */}
            {recordingTime > 0 && (
              <Button
                onClick={handleSaveVoice}
                className="w-full gap-2 bg-primary hover:bg-primary/90 animate-slide-up"
                disabled={recordingTime < 30}
              >
                <Save className="w-4 h-4" />
                Save Voice Clone ({recordingTime}s)
              </Button>
            )}
          </div>
        </div>

        {/* Sidebar - Predefined Voices */}
        <div className="space-y-6">
          <div className="bg-muted border border-border rounded-xl p-6 animate-slide-up">
            <h3 className="font-bold text-foreground mb-4">Predefined Voices</h3>
            <div className="space-y-2">
              {mockVoices.map((voice) => (
                <button
                  key={voice.id}
                  className="w-full p-3 bg-background border border-border rounded-lg hover:border-primary/50 transition-colors text-left group"
                >
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {voice.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{voice.language.toUpperCase()}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Custom Voices */}
      {customVoices.length > 0 && (
        <div className="animate-slide-up">
          <h2 className="text-xl font-bold text-foreground mb-4">Your Custom Voices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customVoices.map((voice) => (
              <div
                key={voice.id}
                className="bg-muted border border-primary/30 rounded-xl p-6 hover:border-primary/60 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-foreground">{voice.name}</h3>
                    <p className="text-xs text-muted-foreground">{voice.language.toUpperCase()}</p>
                  </div>
                  <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full font-medium">Custom</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors flex items-center justify-center gap-2 text-xs">
                    <Play className="w-3 h-3" /> Preview
                  </button>
                  <button
                    onClick={() => deleteCustomVoice(voice.id)}
                    className="px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
