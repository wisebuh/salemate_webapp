"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/hooks/useTheme";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

import {
  LayoutDashboard, Users, Briefcase, BarChart3,
  FileText, Settings, Search, Bell, Moon, Sun,
  ChevronRight, Sparkles, Menu, X, Loader,
} from "lucide-react";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { isDarkMode, toggleIsDarkMode, color } = useTheme();

  // Desktop: sidebar collapsed/expanded. Mobile: sidebar open/closed.
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const pathname = usePathname();
  const router = useRouter();
  const [loadingAuth, setLoadingAuth] = useState(true);

  // Check auth status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/Login");
      } else {
        setLoadingAuth(false);
      }
    });
    return () => unsubscribe();
  }, [router]);
  // Detect mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handler = (e: MediaQueryListEvent | MediaQueryList) => {
      setIsMobile(e.matches);
      // Auto-close sidebar when switching to mobile
      if (e.matches) setSidebarOpen(false);
    };
    handler(mq);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (isMobile && sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isMobile, sidebarOpen]);

  const navItems = [
    { id: "dashboard", label: "Dashboard", href: "/Dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: "sales",     label: "Sales",     href: "/Sales",     icon: <Briefcase className="w-5 h-5" /> },
    { id: "reports",   label: "Reports",   href: "/Report",    icon: <BarChart3 className="w-5 h-5" /> },
    { id: "contacts",  label: "Contacts",  href: "/Contact",   icon: <Users className="w-5 h-5" /> },
    { id: "documents", label: "Documents", href: "/Documents", icon: <FileText className="w-5 h-5" /> },
    { id: "settings",  label: "Settings",  href: "/Settings",  icon: <Settings className="w-5 h-5" /> },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  // Close sidebar on nav click (mobile only)
  const handleNavClick = () => {
    if (isMobile) setSidebarOpen(false);
  };

  const showLabels = isMobile || sidebarOpen;

  if (loadingAuth) {
    return (
      <div className={`min-h-screen ${color.bg} flex items-center justify-center`}>
        <Loader className={`w-8 h-8 animate-spin ${color.accentText}`} />
      </div>
    );
  }
  const user = auth.currentUser;
  return (
    <div className={`min-h-screen ${color.bg} ${color.text} flex transition-colors duration-300 relative`}>

      {/* ── Mobile backdrop overlay ── */}
      {isMobile && sidebarOpen && (
        <div
          role="button"
          aria-label="Close sidebar"
          tabIndex={0}
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm transition-opacity duration-300 cursor-pointer"
        />
      )}

      {/* ── Sidebar ── */}
      {/* Sidebar - Mobile: fixed slide-over drawer */}
      <aside
        className={`
          ${color.navBg} border-r ${color.navBorder} flex flex-col shrink-0
          transition-all duration-300 ease-in-out z-40

          fixed top-0 left-0 h-full
          ${isMobile
            ? sidebarOpen ? "w-64 translate-x-0 shadow-2xl" : "w-64 -translate-x-full"
            : `relative translate-x-0 ${sidebarOpen ? "w-64" : "w-20"}`
          }
        `}
      >
        {/* Logo row */}
        <div className="h-16 flex items-center px-4 border-b border-gray-200/20 shrink-0">
          <div className={`w-8 h-8 ${color.accent} rounded-lg flex items-center justify-center shrink-0`}>
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {showLabels && (
            <span className="ml-3 font-bold text-lg truncate">SaleMate</span>
          )}
          {/* Close button inside drawer on mobile */}
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(false)}
              className={`ml-auto p-1.5 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link key={item.id} href={item.href} onClick={handleNavClick} className="block">
              <div
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${isActive(item.href)
                    ? `${color.accent} bg-opacity-10 ${color.navTextActive}`
                    : `${color.navText} ${color.navTextHover}`}
                  ${!showLabels ? "justify-center" : ""}
                `}
                title={!showLabels ? item.label : undefined}
              >
                {item.icon}
                {showLabels && <span>{item.label}</span>}
              </div>
            </Link>
          ))}
        </nav>

        {/* Collapse toggle — desktop only */}
        {!isMobile && (
          <div className="p-4 border-t border-gray-200/20 shrink-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`w-full flex items-center justify-center p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}
              aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            >
              <ChevronRight
                className={`w-5 h-5 transition-transform duration-300 ${sidebarOpen ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}
      </aside>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header
          className={`
            h-16 ${color.navBg} border-b ${color.navBorder}
            flex items-center justify-between px-4 md:px-6
            sticky top-0 z-20
          `}
        >
          {/* Left: hamburger (mobile) + search */}
          <div className="flex items-center gap-3 flex-1 min-w-0">

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setSidebarOpen(true)}
              className={`md:hidden p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover} shrink-0`}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
              <input
                type="text"
                placeholder="Search deals, contacts..."
                className={`
                  w-full pl-10 pr-4 py-2 rounded-xl text-sm border
                  ${color.inputBorder} ${color.inputBg} ${color.text}
                  focus:outline-none focus:ring-2 ${color.inputFocus} ${color.placeholder}
                `}
              />
            </div>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0 ml-3">
            <button
              onClick={toggleIsDarkMode}
              className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button className={`relative p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`} aria-label="Notifications">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div
              className={`w-8 h-8 ${color.accent} rounded-full flex items-center justify-center text-white text-sm font-bold cursor-pointer`}
              aria-label="User profile"
            >
              {user?.displayName?.split(" ")[0][0]}{user?.displayName?.split(" ")[1][0]}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}