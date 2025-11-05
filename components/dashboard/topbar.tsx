"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, Bell, User, Menu, X, Settings, LogOut } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useConvigentStore } from "@/lib/store"
import { Badge } from "@/components/ui/badge"

interface TopbarProps {
  onSidebarToggle?: () => void
  showMobileMenu?: boolean
}

export default function DashboardTopbar({ onSidebarToggle, showMobileMenu = false }: TopbarProps) {
  const router = useRouter()
  const [searchValue, setSearchValue] = useState("")
  const { auth, setUser } = useConvigentStore()
  const user = auth.user

  // Mock notifications count
  const notificationCount = 3

  const handleSignOut = () => {
    setUser(null)
    router.push("/sign-in")
  }

  return (
    <div className="h-16 border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-30">
      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onSidebarToggle}
          className="md:hidden"
        >
          {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-lg items-center gap-2 bg-muted/50 border border-border/50 rounded-lg px-3 hover:border-primary/50 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
          <Search className="w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search projects, flows, or settings..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="border-0 bg-transparent text-sm placeholder-muted-foreground focus-visible:outline-none focus-visible:ring-0"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Mobile Search */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
          >
            <Search className="w-5 h-5" />
          </Button>

          {/* Voice Studio - Mobile */}
          <Button
            variant="outline"
            size="sm"
            className="gap-2 md:hidden"
          >
            <span className="text-xs">Voice</span>
          </Button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                {notificationCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-primary text-primary-foreground text-xs">
                    {notificationCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-96 overflow-y-auto">
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <p className="font-medium text-sm">Payment Received</p>
                  <p className="text-xs text-muted-foreground">Your payment has been processed successfully.</p>
                  <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <p className="font-medium text-sm">New Flow Completed</p>
                  <p className="text-xs text-muted-foreground">Daily Lead Calls finished with 45 successful calls.</p>
                  <p className="text-xs text-muted-foreground mt-1">5 hours ago</p>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <p className="font-medium text-sm">System Update</p>
                  <p className="text-xs text-muted-foreground">Security patches have been applied.</p>
                  <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                </DropdownMenuItem>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-center justify-center text-primary">
                View all notifications
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2 h-auto p-2">
                <Avatar className="w-8 h-8 border-2 border-primary/20">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-primary/60 text-primary-foreground font-bold text-xs">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:flex flex-col items-start">
                  <span className="text-sm font-medium text-foreground">{user?.name || "User"}</span>
                  <span className="text-xs text-muted-foreground">{user?.subscriptionTier?.toUpperCase() || "FREE"}</span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">{user?.name || "User"}</p>
                  <p className="text-xs text-muted-foreground">{user?.email || "user@convigent.ai"}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="w-4 h-4 mr-2" />
                Profile Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="w-4 h-4 mr-2" />
                Account Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
