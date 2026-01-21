"use client"

import { TrendingUp, Users, DollarSign, Activity } from "lucide-react"

const stats = [
  {
    title: "Total Users",
    value: "1,248",
    change: "+12%",
    icon: Users,
    bgColor: "bg-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    title: "Active Sessions",
    value: "342",
    change: "+8%",
    icon: Activity,
    bgColor: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  {
    title: "Revenue",
    value: "$48,582",
    change: "+23%",
    icon: DollarSign,
    bgColor: "bg-purple-500/20",
    iconColor: "text-purple-400",
  },
  {
    title: "Growth Rate",
    value: "34.2%",
    change: "+5%",
    icon: TrendingUp,
    bgColor: "bg-pink-500/20",
    iconColor: "text-pink-400",
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-white/60">Welcome back! Here's your performance overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.title}
              className={`group rounded-xl p-6 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden`}
            >
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-2.5 rounded-lg ${stat.bgColor}`}>
                    <Icon size={24} className={stat.iconColor} />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-500/20 text-green-300">
                    {stat.change}
                  </span>
                </div>
                <p className="text-white/60 text-sm mb-2">{stat.title}</p>
                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl p-6 bg-white/5 backdrop-blur-xl border border-white/10">
          <h2 className="text-xl font-bold text-white mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center gap-4 pb-4 border-b border-white/5 last:border-0 hover:bg-white/5 px-3 py-2 rounded-lg transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-cyan-400" />
                <div className="flex-1">
                  <p className="text-white/90 font-medium">User activity event {i}</p>
                  <p className="text-white/50 text-sm">Just now</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl p-6 bg-white/5 backdrop-blur-xl border border-white/10">
          <h2 className="text-xl font-bold text-white mb-6">Quick Stats</h2>
          <div className="space-y-4">
            <div>
              <p className="text-white/60 text-sm mb-2">Conversion Rate</p>
              <p className="text-2xl font-bold text-white">3.42%</p>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-3/5 bg-gradient-to-r from-cyan-500 to-blue-500" />
            </div>
            <div>
              <p className="text-white/60 text-sm mb-2">Avg. Session Duration</p>
              <p className="text-2xl font-bold text-white">4m 32s</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
