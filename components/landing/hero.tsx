"use client"
import { useVoiceDemoStore } from "@/lib/voice-store"

export default function LandingHero() {
  const setIsOpen = useVoiceDemoStore((state) => state.setIsOpen)

  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="text-sm font-medium text-primary">Now available for Indian languages</span>
          </div>

          {/* Heading */}
          <h1 className="text-balance text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            AI Voice Agents for Indian Languages
          </h1>

          {/* Subheading */}
          <p className="text-balance text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Automate customer interactions with intelligent voice agents. Support for Hindi, Tamil, Telugu, Kannada, and
            more.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors"
            >
              Demo Voice Agent
            </button>
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-foreground border border-border rounded-lg hover:bg-muted transition-colors"
            >
              Create Assistant
            </a>
          </div>

          {/* Visual element - animated box */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 blur-3xl" />
            <div className="relative bg-muted border border-border rounded-lg p-8 sm:p-12">
              <div className="flex items-center justify-center gap-4">
                <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center">
                  <div className="w-12 h-12 bg-primary/40 rounded animate-pulse" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-muted-foreground">Voice Call in Progress</p>
                  <p className="text-2xl font-bold text-foreground">00:42 seconds</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
