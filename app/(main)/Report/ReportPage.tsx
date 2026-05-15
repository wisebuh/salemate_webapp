"use client";

import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import {
  Download,
  Calendar,
  TrendingUp,
  DollarSign,
  Target,
  Clock,
  ChevronDown,
  Filter,
} from "lucide-react";

export default function ReportPage() {
  const { color } = useTheme();
  const [dateRange, setDateRange] = useState("This Quarter");
  const [activeReport, setActiveReport] = useState("overview");

  const revenueData = [
    { month: "Jan", actual: 45000, target: 50000, lastYear: 38000 },
    { month: "Feb", actual: 52000, target: 55000, lastYear: 42000 },
    { month: "Mar", actual: 48000, target: 52000, lastYear: 45000 },
    { month: "Apr", actual: 61000, target: 58000, lastYear: 49000 },
    { month: "May", actual: 58000, target: 60000, lastYear: 51000 },
    { month: "Jun", actual: 72000, target: 65000, lastYear: 55000 },
  ];

  const teamPerformance = [
    { name: "Sarah Chen", deals: 24, revenue: 284000, winRate: 68, avatar: "SC" },
    { name: "Marcus Johnson", deals: 19, revenue: 215000, winRate: 58, avatar: "MJ" },
    { name: "Elena Rodriguez", deals: 31, revenue: 342000, winRate: 74, avatar: "ER" },
    { name: "David Kim", deals: 16, revenue: 178000, winRate: 52, avatar: "DK" },
    { name: "Lisa Park", deals: 22, revenue: 256000, winRate: 64, avatar: "LP" },
  ];

  const conversionFunnel = [
    { stage: "Leads", count: 1250, percentage: 100 },
    { stage: "Qualified", count: 580, percentage: 46 },
    { stage: "Opportunities", count: 320, percentage: 26 },
    { stage: "Proposals", count: 180, percentage: 14 },
    { stage: "Closed", count: 95, percentage: 8 },
  ];

  const forecastData = [
    { label: "Best Case", value: 420000, width: "100%", color: color.success },
    { label: "Commit", value: 380000, width: "90%", color: color.chartPrimary },
    { label: "Pipeline", value: 290000, width: "69%", color: color.warning },
    { label: "Quota", value: 400000, width: "95%", color: color.chartQuaternary },
  ];

  const maxRevenue = Math.max(...revenueData.map((d) => Math.max(d.actual, d.target, d.lastYear)));

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Reports & Analytics</h1>
        <div className="flex items-center gap-3">
          <button className={`px-4 py-2 rounded-lg text-sm font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center gap-2`}>
            <Calendar className="w-4 h-4" />
            {dateRange}
            <ChevronDown className="w-3 h-3" />
          </button>
          <button className={`px-4 py-2 rounded-lg text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover} flex items-center gap-2`}>
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Report Tabs */}
      <div className={`flex gap-2 p-1 rounded-xl border ${color.border} ${color.card} w-fit`}>
        {[
          { id: "overview", label: "Overview" },
          { id: "pipeline", label: "Pipeline" },
          { id: "team", label: "Team" },
          { id: "forecast", label: "Forecast" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveReport(tab.id)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeReport === tab.id ? `${color.btnPrimary} shadow-sm` : `${color.navText} ${color.navTextHover}`}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: "$336,000", change: "+18.2%", up: true, icon: <DollarSign className="w-5 h-5" /> },
          { label: "Deals Closed", value: "95", change: "+12", up: true, icon: <Target className="w-5 h-5" /> },
          { label: "Avg Deal Size", value: "$3,537", change: "+5.4%", up: true, icon: <TrendingUp className="w-5 h-5" /> },
          { label: "Sales Cycle", value: "24 days", change: "-3 days", up: true, icon: <Clock className="w-5 h-5" /> },
        ].map((kpi, i) => (
          <div key={i} className={`p-5 rounded-2xl border ${color.border} ${color.card}`}>
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg ${color.accent} bg-opacity-10 ${color.accentText}`}>
                {kpi.icon}
              </div>
              <span className={`text-xs font-semibold ${kpi.up ? color.success : color.danger}`}>
                {kpi.change}
              </span>
            </div>
            <div className="text-2xl font-bold">{kpi.value}</div>
            <div className={`text-xs ${color.textMuted} mt-1`}>{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Revenue vs Target</h2>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5">
              <span className={`w-3 h-3 rounded-full ${color.chartPrimary}`} />
              Actual
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`w-3 h-3 rounded-full ${color.chartSecondary}`} />
              Target
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`w-3 h-3 rounded-full ${color.chartTertiary}`} />
              Last Year
            </span>
          </div>
        </div>
        <div className="h-64 flex items-end gap-4">
          {revenueData.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end justify-center gap-1 h-52">
                <div className={`w-3 ${color.chartTertiary} rounded-t opacity-40`} style={{ height: `${(d.lastYear / maxRevenue) * 100}%` }} />
                <div className={`w-3 ${color.chartSecondary} rounded-t opacity-30`} style={{ height: `${(d.target / maxRevenue) * 100}%` }} />
                <div className={`w-5 ${color.chartPrimary} rounded-t transition-all hover:opacity-80`} style={{ height: `${(d.actual / maxRevenue) * 100}%` }} />
              </div>
              <span className={`text-xs ${color.textMuted}`}>{d.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Funnel */}
        <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
          <h2 className="text-lg font-semibold mb-6">Conversion Funnel</h2>
          <div className="space-y-4">
            {conversionFunnel.map((stage, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{stage.stage}</span>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs ${color.textMuted}`}>{stage.count.toLocaleString()}</span>
                    <span className="text-xs font-semibold">{stage.percentage}%</span>
                  </div>
                </div>
                <div className={`h-8 rounded-full ${color.card} overflow-hidden relative`}>
                  <div
                    className={`h-full rounded-lg ${color.accent} flex items-center justify-end pr-3 transition-all duration-1000`}
                    style={{ width: `${stage.percentage}%`, opacity: 0.3 + (stage.percentage / 150) }}
                  >
                    <span className="text-xs text-white font-medium">{stage.percentage}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Forecast */}
        <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
          <h2 className="text-lg font-semibold mb-6">Revenue Forecast</h2>
          <div className="space-y-6">
            {forecastData.map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{item.label}</span>
                  <span className="text-sm font-bold">${item.value.toLocaleString()}</span>
                </div>
                <div className={`h-3 rounded-full ${color.card} overflow-hidden`}>
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: item.width }} />
                </div>
              </div>
            ))}

            <div className={`mt-6 p-4 rounded-xl border ${color.border} ${color.bg}`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Quota Attainment</span>
                <span className={`text-lg font-bold ${color.success}`}>105%</span>
              </div>
              <p className={`text-xs ${color.textMuted} mt-1`}>You&apos;re on track to exceed your quarterly target</p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Performance Table */}
      <div className={`rounded-2xl border ${color.border} ${color.card} overflow-hidden`}>
        <div className="p-6 border-b border-gray-200/20">
          <h2 className="text-lg font-semibold">Team Performance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${color.border} ${color.tableHeader} text-xs uppercase tracking-wider`}>
                <th className="text-left px-6 py-4 font-medium">Rep</th>
                <th className="text-left px-6 py-4 font-medium">Deals</th>
                <th className="text-left px-6 py-4 font-medium">Revenue</th>
                <th className="text-left px-6 py-4 font-medium">Win Rate</th>
                <th className="text-left px-6 py-4 font-medium">Performance</th>
              </tr>
            </thead>
            <tbody>
              {teamPerformance.map((rep, i) => (
                <tr key={i} className={`border-b ${color.border} ${color.tableRowHover} transition-colors`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${color.accent} flex items-center justify-center text-white text-xs font-bold`}>
                        {rep.avatar}
                      </div>
                      <span className="text-sm font-medium">{rep.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{rep.deals}</td>
                  <td className="px-6 py-4 text-sm font-semibold">${rep.revenue.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">{rep.winRate}%</td>
                  <td className="px-6 py-4">
                    <div className={`w-24 h-2 rounded-full ${color.card} overflow-hidden`}>
                      <div
                        className={`h-full rounded-full ${rep.winRate >= 70 ? color.success : rep.winRate >= 60 ? color.chartPrimary : color.warning}`}
                        style={{ width: `${rep.winRate}%` }}
                      />
                    </div>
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