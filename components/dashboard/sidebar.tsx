"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LayoutDashboard, FolderKanban, GitBranch, Mic, Settings, BookOpen, LogOut, Menu, X } from "lucide-react"
import { useConvigentStore } from "@/lib/store"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const menuItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Assistants", href: "/dashboard/projects", icon: FolderKanban },
  { label: "Flows", href: "/dashboard/flows", icon: GitBranch },
  { label: "Voice Studio", href: "/dashboard/voice-studio", icon: Mic },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Documentation", href: "https://docs.convigent.ai", icon: BookOpen, external: true },
]

interface DashboardSidebarProps {
  isMobile?: boolean
  onClose?: () => void
}

export default function DashboardSidebar({ isMobile = false, onClose }: DashboardSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { auth, setUser } = useConvigentStore()
  const user = auth.user

  const handleSignOut = () => {
    setUser(null)
    router.push("/sign-in")
  }

  return (
    <div className="h-full bg-gradient-to-b from-background via-background to-background/95 border-r border-border/50 flex flex-col backdrop-blur-sm">
      {/* Logo */}
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="font-display text-xl font-bold text-foreground">Convigent</span>
          </div>
          {isMobile && onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="md:hidden"
            >
              <X className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))
          const Icon = item.icon

          if (item.external) {
            return (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all hover:scale-[1.02] group"
              >
                <Icon className="w-5 h-5 group-hover:text-primary transition-colors" />
                {item.label}
              </a>
            )
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={isMobile ? onClose : undefined}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all group ${
                isActive
                  ? "bg-gradient-to-r from-primary/20 to-primary/10 text-primary shadow-lg shadow-primary/10 border border-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50 hover:scale-[1.02]"
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-all ${
                  isActive
                    ? "text-primary scale-110"
                    : "group-hover:text-primary group-hover:scale-110"
                }`}
              />
              <span className={isActive ? "font-semibold" : ""}>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* User Profile Section */}
      <div className="p-4 border-t border-border/50 space-y-3">
        {/* User Info */}
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-muted/30">
          <Avatar className="w-9 h-9 border-2 border-primary/20">
            <AvatarFallback className="bg-gradient-to-br from-primary to-primary/60 text-primary-foreground font-bold">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{user?.name || "User"}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email || "user@convigent.ai"}</p>
          </div>
        </div>

        {/* Sign Out Button */}
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all group"
        >
          <LogOut className="w-5 h-5 group-hover:text-destructive transition-colors" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  )
}
