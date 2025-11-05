"use client"

import { useRouter } from "next/navigation"
import { useConvigentStore } from "@/lib/store"
import { FileText, MessageCircle, ChevronDown, Phone, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts"
import { format } from "date-fns"

// Mock data for charts
const callData = [
  { date: "Mon", calls: 0, success: 0 },
  { date: "Tue", calls: 0, success: 0 },
  { date: "Wed", calls: 0, success: 0 },
  { date: "Thu", calls: 0, success: 0 },
  { date: "Fri", calls: 0, success: 0 },
  { date: "Sat", calls: 0, success: 0 },
  { date: "Sun", calls: 0, success: 0 },
]

const weeklyComparison = {
  current: { calls: 0, duration: 0, cost: 0, successRate: 0 },
  previous: { calls: 0, duration: 0, cost: 0, successRate: 0 },
}

function MetricCard({ label, value, change, trend }: { label: string; value: string; change?: number; trend?: "up" | "down" }) {
  const isPositive = change !== undefined && change > 0
  const TrendIcon = trend === "up" ? TrendingUp : TrendingDown
  const ArrowIcon = trend === "up" ? ArrowUpRight : ArrowDownRight

  return (
    <div className="bg-muted border border-border rounded-lg p-6">
      <p className="text-sm text-muted-foreground mb-2">{label}</p>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-bold text-foreground">{value}</p>
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-sm ${isPositive ? "text-green-500" : "text-muted-foreground"}`}>
            {trend && <ArrowIcon className="w-3 h-3" />}
            <span>{change > 0 ? "+" : ""}{change.toFixed(1)}%</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function DashboardOverview() {
  const router = useRouter()
  const { auth, projects, activities } = useConvigentStore()
  const user = auth.user

  // Format email for org display
  const orgName = user?.email ? `${user.email.split("@")[0]}'s Org` : "Your Org"

  // Calculate metrics
  const totalCalls = 0
  const avgDuration = "0:00"
  const totalCost = "0 credits"
  const avgCost = "0 cr/call"
  const successRate = 0

  // Get recent activities
  const recentActivities = activities.slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{orgName}</p>
          <h1 className="text-5xl font-bold text-foreground">
            Welcome {user?.name?.split(" ")[0] || "User"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="gap-2 bg-background border-border hover:bg-muted"
          >
            <FileText className="w-4 h-4" />
            Docs
          </Button>
          <Button
            variant="outline"
            className="gap-2 bg-background border-border hover:bg-muted"
          >
            <MessageCircle className="w-4 h-4" />
            Discord
          </Button>
        </div>
      </div>

      {/* Metrics Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Metrics</h2>
          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 bg-background border-border hover:bg-muted">
                  All Assistants
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>All Assistants</DropdownMenuItem>
                <DropdownMenuItem>Active Only</DropdownMenuItem>
                <DropdownMenuItem>Inactive Only</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 bg-background border-border hover:bg-muted">
                  Last Month
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Last 7 Days</DropdownMenuItem>
                <DropdownMenuItem>Last Month</DropdownMenuItem>
                <DropdownMenuItem>Last 3 Months</DropdownMenuItem>
                <DropdownMenuItem>Last Year</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Number of Calls"
            value={totalCalls.toString()}
            change={0}
            trend="down"
          />
          <MetricCard
            label="Avg Duration"
            value={avgDuration}
            change={0}
            trend="down"
          />
          <MetricCard
            label="Total Cost"
            value={totalCost}
            change={0}
            trend="down"
          />
          <MetricCard
            label="Avg Cost"
            value={avgCost}
            change={0}
            trend="down"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Call Volume Chart */}
          <div className="bg-muted border border-border rounded-lg p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Call Volume (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={callData}>
                <defs>
                  <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.5203 0.2543 264.19)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="oklch(0.5203 0.2543 264.19)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="date" className="text-xs text-muted-foreground" />
                <YAxis className="text-xs text-muted-foreground" />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.2029 0.0037 345.62)",
                    border: "1px solid oklch(1 0 0 / 10%)",
                    borderRadius: "0.5rem",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="calls"
                  stroke="oklch(0.5203 0.2543 264.19)"
                  fillOpacity={1}
                  fill="url(#colorCalls)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Success Rate Chart */}
          <div className="bg-muted border border-border rounded-lg p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Success Rate Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={callData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="date" className="text-xs text-muted-foreground" />
                <YAxis className="text-xs text-muted-foreground" domain={[0, 100]} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.2029 0.0037 345.62)",
                    border: "1px solid oklch(1 0 0 / 10%)",
                    borderRadius: "0.5rem",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="success"
                  stroke="oklch(0.7775 0.2447 144.9)"
                  strokeWidth={2}
                  dot={{ fill: "oklch(0.7775 0.2447 144.9)", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Call Success Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Call Success</h2>
        <div className="bg-muted border border-border rounded-lg p-12 min-h-[400px] flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-background/50 rounded-full flex items-center justify-center">
                <Phone className="w-8 h-8 text-muted-foreground" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-foreground">Oops...</h3>
            <p className="text-base text-muted-foreground">
              You don't have any calls yet
            </p>
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      {recentActivities.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Recent Activity</h2>
          <div className="bg-muted border border-border rounded-lg p-6 space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-3 border-b border-border last:border-0">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <div className="flex-1">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{activity.entityName}</span>{" "}
                    {activity.type === "create" && "was created"}
                    {activity.type === "update" && "was updated"}
                    {activity.type === "delete" && "was deleted"}
                    {activity.details && ` - ${activity.details}`}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {format(activity.timestamp, "MMM d, yyyy 'at' h:mm a")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
