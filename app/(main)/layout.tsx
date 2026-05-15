"use client";

import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, Briefcase, BarChart3,
  FileText, Settings, Search, Bell, Moon, Sun,
  ChevronRight, Sparkles,
} from "lucide-react";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { isDarkMode, toggleIsDarkMode, color } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();

  const navItems = [
    { id: "dashboard", label: "Dashboard", href: "/Dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: "sales",     label: "Sales",     href: "/Sales",     icon: <Briefcase className="w-5 h-5" /> },
    { id: "reports",   label: "Reports",   href: "/Report",    icon: <BarChart3 className="w-5 h-5" /> },
    { id: "contacts",  label: "Contacts",  href: "/Contact",   icon: <Users className="w-5 h-5" /> },
    { id: "documents", label: "Documents", href: "/Documents", icon: <FileText className="w-5 h-5" /> },
    { id: "settings",  label: "Settings",  href: "/Settings",  icon: <Settings className="w-5 h-5" /> },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  return (
    <div className={`min-h-screen ${color.bg} ${color.text} flex transition-colors duration-300`}>

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-20"} ${color.navBg} border-r ${color.navBorder} shrink-0 transition-all duration-300 flex flex-col`}>
        <div className="h-16 flex items-center px-4 border-b border-gray-200/20">
          <div className={`w-8 h-8 ${color.accent} rounded-lg flex items-center justify-center shrink-0`}>
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {sidebarOpen && <span className="ml-3 font-bold text-lg">SaleMate</span>}
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => (
            <Link key={item.id} href={item.href} className="block">
              <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                ${isActive(item.href)
                  ? `${color.accent} bg-opacity-10 ${color.navTextActive}`
                  : `${color.navText} ${color.navTextHover}`}`}>
                {item.icon}
                {sidebarOpen && <span>{item.label}</span>}
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200/20">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`w-full flex items-center justify-center p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}
          >
            <ChevronRight className={`w-5 h-5 transition-transform ${sidebarOpen ? "rotate-180" : ""}`} />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className={`h-16 ${color.navBg} border-b ${color.navBorder} flex items-center justify-between px-6 sticky top-0 z-40`}>
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-md w-full">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
              <input
                type="text"
                placeholder="Search deals, contacts, or activities..."
                className={`w-full pl-10 pr-4 py-2 rounded-xl text-sm border ${color.inputBorder} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus} ${color.placeholder}`}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleIsDarkMode} className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button className={`relative p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className={`w-8 h-8 ${color.accent} rounded-full flex items-center justify-center text-white text-sm font-bold`}>
              JD
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}