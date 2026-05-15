"use client";

import { useTheme } from "@/hooks/useTheme";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Calendar,
  Filter,
  Download,
  Plus,
  Briefcase,
} from "lucide-react";
import { auth } from "@/lib/firebase";

export default function DashboardPage() {
  const { color } = useTheme();

  const stats = [
    { label: "Total Revenue", value: "$284,520", change: "+12.5%", trend: "up", icon: <DollarSign className="w-5 h-5" />, chart: [30, 45, 35, 55, 48, 62, 58, 75, 68, 82, 78, 90] },
    { label: "Active Deals", value: "142", change: "+8.2%", trend: "up", icon: <Briefcase className="w-5 h-5" />, chart: [20, 35, 30, 45, 40, 55, 50, 65, 60, 70, 68, 80] },
    { label: "Win Rate", value: "34.8%", change: "-2.1%", trend: "down", icon: <Target className="w-5 h-5" />, chart: [40, 38, 42, 35, 45, 38, 40, 36, 42, 38, 40, 35] },
    { label: "Avg Deal Size", value: "$12,400", change: "+5.7%", trend: "up", icon: <Activity className="w-5 h-5" />, chart: [25, 30, 28, 35, 32, 40, 38, 45, 42, 48, 46, 52] },
  ];

  const pipelineStages = [
    { name: "Prospecting", count: 45, value: "$540K", color: "bg-purple-500" },
    { name: "Qualification", count: 32, value: "$380K", color: "bg-blue-500" },
    { name: "Proposal", count: 28, value: "$420K", color: "bg-cyan-500" },
    { name: "Negotiation", count: 18, value: "$280K", color: "bg-amber-500" },
    { name: "Closed Won", count: 19, value: "$235K", color: "bg-emerald-500" },
  ];

  const recentDeals = [
    { company: "Acme Corp", contact: "John Smith", value: "$45,000", stage: "Negotiation", date: "2h ago", status: "hot" },
    { company: "TechFlow Inc", contact: "Sarah Chen", value: "$28,500", stage: "Proposal", date: "5h ago", status: "warm" },
    { company: "CloudNine", contact: "Mike Ross", value: "$62,000", stage: "Closed Won", date: "1d ago", status: "won" },
    { company: "DataPulse", contact: "Emily Wang", value: "$18,000", stage: "Qualification", date: "1d ago", status: "cold" },
    { company: "NexGen Labs", contact: "David Kim", value: "$35,000", stage: "Prospecting", date: "2d ago", status: "warm" },
  ];

  const activities = [
    { text: "Deal with Acme Corp moved to Negotiation", time: "10 min ago", user: "You" },
    { text: "Sent proposal to TechFlow Inc", time: "1 hr ago", user: "You" },
    { text: "Call scheduled with CloudNine", time: "3 hrs ago", user: "Auto" },
    { text: "Added note: 'Budget confirmed for Q3'", time: "5 hrs ago", user: "You" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "hot": return "bg-red-500";
      case "warm": return "bg-amber-500";
      case "won": return "bg-emerald-500";
      default: return "bg-gray-400";
    }
  };

  const getStageBadge = (stage: string) => {
    switch (stage) {
      case "Closed Won": return `${color.successBg} ${color.success}`;
      case "Negotiation": return `${color.warningBg} ${color.warning}`;
      default: return `${color.infoBg} ${color.info}`;
    }
  };
  const user = auth.currentUser;
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className={`text-sm ${color.textMuted}`}>Welcome back{user?.displayName ? `, ${user.displayName.split(" ")[0]}` : ""}, here&apos;s what&apos;s happening today</p>
        </div>
        <div className="flex gap-2">
          <button className={`px-4 py-2 rounded-lg text-sm font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center gap-2`}>
            <Calendar className="w-4 h-4" />
            This Month
          </button>
          <button className={`px-4 py-2 rounded-lg text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover} flex items-center gap-2`}>
            <Plus className="w-4 h-4" />
            New Deal
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className={`p-5 rounded-2xl border ${color.border} ${color.card} ${color.cardHover} transition-all group`}>
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2 rounded-lg ${color.accent} bg-opacity-10 ${color.accentText}`}>
                {stat.icon}
              </div>
              <span className={`flex items-center gap-1 text-xs font-semibold ${stat.trend === "up" ? color.success : color.danger}`}>
                {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <div className={`text-xs ${color.textMuted} mb-4`}>{stat.label}</div>
            <div className="flex items-end gap-1 h-10">
              {stat.chart.map((h, j) => (
                <div key={j} className={`flex-1 rounded-t ${color.accent} transition-all group-hover:opacity-80`} style={{ height: `${h}%`, opacity: 0.2 + (h / 150) }} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Pipeline & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`lg:col-span-2 p-6 rounded-2xl border ${color.border} ${color.card}`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Sales Pipeline</h2>
            <button className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            {pipelineStages.map((stage, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{stage.name}</span>
                    <span className={`text-xs ${color.textMuted}`}>{stage.count} deals · {stage.value}</span>
                  </div>
                  <div className={`h-2 rounded-full ${color.card} overflow-hidden`}>
                    <div className={`h-full rounded-full ${stage.color} transition-all duration-1000`} style={{ width: `${(stage.count / 45) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Recent Activity</h2>
            <span className={`text-xs ${color.accentText} font-medium cursor-pointer`}>View All</span>
          </div>
          <div className="space-y-4">
            {activities.map((activity, i) => (
              <div key={i} className="flex gap-3">
                <div className={`w-2 h-2 mt-2 rounded-full ${color.accent} shrink-0`} />
                <div>
                  <p className="text-sm">{activity.text}</p>
                  <div className={`flex items-center gap-2 mt-1 text-xs ${color.textMuted}`}>
                    <span>{activity.time}</span>
                    <span>·</span>
                    <span>{activity.user}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Deals Table */}
      <div className={`rounded-2xl border ${color.border} ${color.card} overflow-hidden`}>
        <div className="p-6 border-b border-gray-200/20 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Deals</h2>
          <div className="flex gap-2">
            <button className={`px-3 py-1.5 rounded-lg text-xs font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center gap-1`}>
              <Filter className="w-3 h-3" />
              Filter
            </button>
            <button className={`px-3 py-1.5 rounded-lg text-xs font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center gap-1`}>
              <Download className="w-3 h-3" />
              Export
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${color.border} ${color.tableHeader} text-xs uppercase tracking-wider`}>
                <th className="text-left px-6 py-4 font-medium">Company</th>
                <th className="text-left px-6 py-4 font-medium">Contact</th>
                <th className="text-left px-6 py-4 font-medium">Value</th>
                <th className="text-left px-6 py-4 font-medium">Stage</th>
                <th className="text-left px-6 py-4 font-medium">Last Activity</th>
                <th className="text-left px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentDeals.map((deal, i) => (
                <tr key={i} className={`border-b ${color.border} ${color.tableRowHover} transition-colors cursor-pointer`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg ${color.accent} bg-opacity-10 flex items-center justify-center text-xs font-bold ${color.accentText}`}>
                        {deal.company[0]}
                      </div>
                      <span className="text-sm font-medium">{deal.company}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{deal.contact}</td>
                  <td className="px-6 py-4 text-sm font-semibold">{deal.value}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${getStageBadge(deal.stage)}`}>
                      {deal.stage}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-sm ${color.textMuted}`}>{deal.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex w-2 h-2 rounded-full ${getStatusColor(deal.status)}`} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}