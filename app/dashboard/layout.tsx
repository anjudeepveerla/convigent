"use client"

import type React from "react"
import { useState, useEffect } from "react"
import DashboardSidebar from "@/components/dashboard/sidebar"
import DashboardTopbar from "@/components/dashboard/topbar"
import { GlobalSearch } from "@/components/search/global-search"
import { useConvigentStore } from "@/lib/store"
import { useRouter } from "next/navigation"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { auth } = useConvigentStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Check authentication
  useEffect(() => {
    if (!auth.isAuthenticated || !auth.user) {
      router.push("/sign-in")
    }
  }, [auth, router])

  // Handle mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth >= 768) {
        setSidebarOpen(false)
      }
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  if (!auth.isAuthenticated || !auth.user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      {/* Desktop Fixed Sidebar */}
      <div className="hidden md:fixed md:inset-y-0 md:z-40 md:w-64 md:flex md:flex-col">
        <DashboardSidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col md:ml-64">
        {/* Top Navigation Bar */}
        <DashboardTopbar
          onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
          showMobileMenu={sidebarOpen}
        />

        {/* Main Content */}
        <main className="flex-1">
          <div className="p-4 sm:p-6 lg:p-8">{children}</div>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && isMobile && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-64 bg-background shadow-2xl">
            <DashboardSidebar isMobile onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}
      <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  )
}
