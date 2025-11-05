"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react"
import { useConvigentStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// Promotional cards content (~60 words each)
const promotionalCards = [
  {
    brand: "Convigent",
    handle: "@ConvigentAI",
    content: "Transform your customer engagement with AI-powered voice agents that understand context and intent. Our advanced language models seamlessly handle complex conversations in multiple Indian languages, ensuring natural and meaningful interactions with every call.",
  },
  {
    brand: "Convigent",
    handle: "@ConvigentAI",
    content: "Scale your business effortlessly with automated voice campaigns that work around the clock. Our intelligent scheduling system optimizes call timing based on your audience, while real-time analytics provide deep insights into performance metrics and customer satisfaction.",
  },
  {
    brand: "Convigent",
    handle: "@ConvigentAI",
    content: "Experience enterprise-grade security and reliability with our voice agent platform. Built with cutting-edge technology, we ensure your data remains protected while delivering exceptional uptime and performance. Join thousands of businesses revolutionizing customer communication.",
  },
]

export default function SignInPage() {
  const router = useRouter()
  const { setUser } = useConvigentStore()
  const emailRef = useRef<HTMLInputElement>(null)
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [currentCardIndex, setCurrentCardIndex] = useState(0)

  // Auto-focus on mount
  useEffect(() => {
    emailRef.current?.focus()
  }, [])

  // Rotate cards every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCardIndex((prev) => (prev + 1) % promotionalCards.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const validateInput = () => {
    if (!email) {
      setError("Please enter your email address")
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address")
      return false
    }

    if (!password) {
      setError("Please enter your password")
      return false
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return false
    }

    setError("")
    return true
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateInput()) {
      return
    }

    setIsLoading(true)
    setError("")

    // Simulate authentication
    setTimeout(() => {
      setUser({
        id: "user-1",
        email: email,
        name: "Demo User",
        createdAt: new Date(),
        subscriptionTier: "pro",
      })
      
      setIsLoading(false)
      router.push("/dashboard")
    }, 1500)
  }

  const handleSocialSignIn = async (provider: "google" | "github" | "discord") => {
    setIsLoading(true)
    setError("")

    // Simulate OAuth
    setTimeout(() => {
      setUser({
        id: "user-1",
        email: `user@${provider}.com`,
        name: `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`,
        createdAt: new Date(),
        subscriptionTier: "pro",
      })
      
      setIsLoading(false)
      router.push("/dashboard")
    }, 1500)
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-background via-background to-background/95">
      {/* Left Section - Sign In Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Sign into your account</h1>
            <p className="text-base text-muted-foreground">
              Easily manage your autonomous voice assistants all in one dashboard.
            </p>
          </div>

          {/* Social Login Buttons */}
          <div className="flex gap-3">
            <Button
              type="button"
              onClick={() => handleSocialSignIn("google")}
              variant="outline"
              className="flex-1 h-12 bg-background border-border hover:bg-muted transition-all"
              disabled={isLoading}
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="text-foreground">Google</span>
            </Button>
            <Button
              type="button"
              onClick={() => handleSocialSignIn("github")}
              variant="outline"
              className="flex-1 h-12 bg-background border-border hover:bg-muted transition-all"
              disabled={isLoading}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="text-foreground">GitHub</span>
            </Button>
            <Button
              type="button"
              onClick={() => handleSocialSignIn("discord")}
              variant="outline"
              className="flex-1 h-12 bg-background border-border hover:bg-muted transition-all"
              disabled={isLoading}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              <span className="text-foreground">Discord</span>
            </Button>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-background text-sm font-medium text-foreground">OR SIGN IN WITH</span>
            </div>
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleSignIn} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email
              </label>
              <Input
                ref={emailRef}
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError("")
                }}
                placeholder="Your email address"
                className="h-12 bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/20"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError("")
                  }}
                  placeholder="Your password"
                  className="h-12 bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/20 pr-11"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>

          {/* Footer Links */}
          <div className="space-y-3 text-center">
            <button
              type="button"
              className="text-sm text-primary hover:text-primary/80 transition-colors"
            >
              Sign in with SSO
            </button>
            <div className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <button
                type="button"
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Sign up
              </button>
            </div>
            <button
              type="button"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Forgot your password?
            </button>
          </div>
        </div>
      </div>

      {/* Right Section - Rotating Promotional Cards */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-12 bg-gradient-to-br from-muted/20 via-muted/10 to-transparent relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle, rgba(59, 130, 246, 0.3) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }} />

        {/* Rotating Cards Container */}
        <div className="relative w-full max-w-md h-[500px]">
          {promotionalCards.map((card, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-background/80 backdrop-blur-xl border border-border/50 rounded-2xl p-8 shadow-2xl transition-all duration-1000 ${
                index === currentCardIndex
                  ? "opacity-100 translate-y-0 scale-100 z-10"
                  : "opacity-0 translate-y-4 scale-95 z-0 pointer-events-none"
              }`}
            >
              {/* Card Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{card.brand}</h3>
                  <p className="text-sm text-muted-foreground">{card.handle}</p>
                </div>
              </div>

              {/* Card Content */}
              <div className="space-y-4">
                <p className="text-base text-foreground leading-relaxed">{card.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
