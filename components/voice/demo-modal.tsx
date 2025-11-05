"use client"

import { useState } from "react"
import { useVoiceDemoStore } from "@/lib/voice-store"
import { X, Mic, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"

type LanguageCode = "hi" | "ta" | "te" | "kn" | "ml" | "bn" | "mr" | "gu"

const languages: { code: LanguageCode; name: string }[] = [
  { code: "hi", name: "Hindi" },
  { code: "ta", name: "Tamil" },
  { code: "te", name: "Telugu" },
  { code: "kn", name: "Kannada" },
  { code: "ml", name: "Malayalam" },
  { code: "bn", name: "Bengali" },
  { code: "mr", name: "Marathi" },
  { code: "gu", name: "Gujarati" },
]

export default function VoiceDemoModal() {
  const { isOpen, setIsOpen } = useVoiceDemoStore()
  const [language, setLanguage] = useState<LanguageCode>("hi")
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [callDuration, setCallDuration] = useState(0)

  const handleStartCall = () => {
    setIsRecording(true)
    setTranscript("Listening...")

    // Simulate recording
    setTimeout(() => {
      setTranscript("I would like to book a demo for your sales platform")
      setIsRecording(false)

      // Simulate AI response
      setTimeout(() => {
        setAiResponse(
          "Great! I would be happy to help you book a demo. Could you please share your preferred time slot - morning, afternoon, or evening?",
        )
        setCallDuration(8)
      }, 1000)
    }, 3000)
  }

  const handleEndCall = () => {
    setIsOpen(false)
    setTranscript("")
    setAiResponse("")
    setCallDuration(0)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-background border border-border rounded-2xl shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 z-10 p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">AI Voice Demo</h2>
          <p className="text-muted-foreground mb-6">Experience our intelligent voice agent in action</p>

          {/* Language Selector */}
          <div className="mb-6">
            <label className="block text-foreground font-medium mb-3">Select Language</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  disabled={isRecording || callDuration > 0}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 ${
                    language === lang.code
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted border border-border text-foreground hover:border-primary/50"
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>

          {/* Voice Wave Animation */}
          <div className="flex items-center justify-center gap-1 py-8 bg-muted border border-border rounded-lg mb-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`w-1 bg-primary rounded-full transition-all ${isRecording ? "animate-pulse" : ""}`}
                style={{
                  height: `${20 + i * 10}px`,
                  animationDelay: `${i * 100}ms`,
                }}
              />
            ))}
          </div>

          {/* Call Timer */}
          {callDuration > 0 && (
            <div className="text-center mb-6">
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="text-2xl font-bold text-primary">00:{callDuration.toString().padStart(2, "0")}</p>
            </div>
          )}

          {/* Transcript */}
          {transcript && (
            <div className="bg-muted border border-border rounded-lg p-4 mb-6">
              <p className="text-xs text-muted-foreground mb-2">Your Input</p>
              <p className="text-foreground">{transcript}</p>
            </div>
          )}

          {/* AI Response */}
          {aiResponse && (
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Volume2 className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">AI Response</p>
                  <p className="text-foreground">{aiResponse}</p>
                </div>
              </div>
            </div>
          )}

          {/* Call Button */}
          <div className="flex gap-3">
            {!isRecording && callDuration === 0 ? (
              <Button onClick={handleStartCall} className="flex-1 gap-2" size="lg">
                <Mic className="w-4 h-4" />
                Start Call
              </Button>
            ) : (
              <>
                <Button onClick={handleEndCall} variant="destructive" className="flex-1" size="lg">
                  End Call
                </Button>
              </>
            )}
          </div>

          {/* Info Text */}
          <p className="text-xs text-muted-foreground text-center mt-4">
            This is a demonstration. No actual call will be made.
          </p>
        </div>
      </div>
    </div>
  )
}
