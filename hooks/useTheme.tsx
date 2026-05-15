"use client";

import { useState, createContext, useContext, ReactNode, useEffect } from "react";

export interface ColorScheme {
  bg: string;
  text: string;
  textMuted: string;
  border: string;
  card: string;
  cardHover: string;
  navBg: string;
  navBorder: string;
  navText: string;
  navTextHover: string;
  navTextActive: string;
  mobileMenuBg: string;
  btnPrimary: string;
  btnPrimaryHover: string;
  btnGhost: string;
  btnGhostHover: string;
  accent: string;
  accentText: string;
  success: string;
  successBg: string;
  warning: string;
  warningBg: string;
  danger: string;
  dangerBg: string;
  info: string;
  infoBg: string;
  chartPrimary: string;
  chartSecondary: string;
  chartTertiary: string;
  chartQuaternary: string;
  stageProspecting: string;
  stageQualification: string;
  stageProposal: string;
  stageNegotiation: string;
  stageClosedWon: string;
  stageClosedLost: string;
  priorityHigh: string;
  priorityHighBg: string;
  priorityMedium: string;
  priorityMediumBg: string;
  priorityLow: string;
  priorityLowBg: string;
  tableHeader: string;
  tableRowHover: string;
  tableBorder: string;
  inputBg: string;
  inputBorder: string;
  inputFocus: string;
  placeholder: string;
  overlay: string;
  modalBg: string;
  modalBorder: string;
  scrollbar: string;
  scrollbarHover: string;
  statusBarStyle: "light-content" | "dark-content";
}

interface ContextTypeProp {
  isDarkMode: boolean;
  toggleIsDarkMode: () => void;
  color: ColorScheme;
  accentTheme: string;
  setAccentTheme: (theme: string) => void;
  density: string;
  setDensity: (density: string) => void;
}

const ThemeContext = createContext<undefined | ContextTypeProp>(undefined);

const lightColors: ColorScheme = {
  bg:                 "bg-white",
  text:               "text-gray-900",
  textMuted:          "text-gray-500",
  border:             "border-gray-200",
  card:               "bg-gray-50",
  cardHover:          "hover:bg-gray-100",
  navBg:              "bg-white/80 backdrop-blur-md",
  navBorder:          "border-gray-200/80",
  navText:            "text-gray-600",
  navTextHover:       "hover:text-gray-900",
  navTextActive:      "text-blue-600",
  mobileMenuBg:       "bg-white",
  btnPrimary:         "bg-blue-600 text-white",
  btnPrimaryHover:    "hover:bg-blue-700",
  btnGhost:           "text-gray-600 border border-gray-200",
  btnGhostHover:      "hover:bg-gray-50 hover:border-gray-300",
  accent:             "bg-blue-600",
  accentText:         "text-blue-600",
  success:            "text-emerald-600",
  successBg:          "bg-emerald-500/10",
  warning:            "text-amber-600",
  warningBg:          "bg-amber-500/10",
  danger:             "text-red-600",
  dangerBg:           "bg-red-500/10",
  info:               "text-cyan-600",
  infoBg:             "bg-cyan-500/10",
  chartPrimary:       "bg-blue-500",
  chartSecondary:     "bg-gray-400",
  chartTertiary:      "bg-emerald-500",
  chartQuaternary:    "bg-purple-500",
  stageProspecting:   "bg-purple-500",
  stageQualification: "bg-blue-500",
  stageProposal:      "bg-cyan-500",
  stageNegotiation:   "bg-amber-500",
  stageClosedWon:     "bg-emerald-500",
  stageClosedLost:    "bg-red-500",
  priorityHigh:       "text-red-500",
  priorityHighBg:     "bg-red-500/10 border-red-500/20",
  priorityMedium:     "text-amber-500",
  priorityMediumBg:   "bg-amber-500/10 border-amber-500/20",
  priorityLow:        "text-gray-500",
  priorityLowBg:      "bg-gray-500/10 border-gray-500/20",
  tableHeader:        "text-gray-500",
  tableRowHover:      "hover:bg-gray-50",
  tableBorder:        "border-gray-200",
  inputBg:            "bg-white",
  inputBorder:        "border-gray-200",
  inputFocus:         "focus:ring-blue-500/50",
  placeholder:        "placeholder-gray-400",
  overlay:            "bg-black/50",
  modalBg:            "bg-white",
  modalBorder:        "border-gray-200",
  scrollbar:          "scrollbar-thumb-gray-300",
  scrollbarHover:     "hover:scrollbar-thumb-gray-400",
  statusBarStyle:     "dark-content",
};

const darkColors: ColorScheme = {
  bg:                 "bg-gray-950",
  text:               "text-gray-100",
  textMuted:          "text-gray-400",
  border:             "border-gray-800",
  card:               "bg-gray-900",
  cardHover:          "hover:bg-gray-800",
  navBg:              "bg-gray-950/80 backdrop-blur-md",
  navBorder:          "border-gray-800/80",
  navText:            "text-gray-400",
  navTextHover:       "hover:text-gray-100",
  navTextActive:      "text-blue-400",
  mobileMenuBg:       "bg-gray-950",
  btnPrimary:         "bg-blue-500 text-white",
  btnPrimaryHover:    "hover:bg-blue-400",
  btnGhost:           "text-gray-400 border border-gray-700",
  btnGhostHover:      "hover:bg-gray-800 hover:border-gray-600",
  accent:             "bg-blue-500",
  accentText:         "text-blue-400",
  success:            "text-emerald-400",
  successBg:          "bg-emerald-500/10",
  warning:            "text-amber-400",
  warningBg:          "bg-amber-500/10",
  danger:             "text-red-400",
  dangerBg:           "bg-red-500/10",
  info:               "text-cyan-400",
  infoBg:             "bg-cyan-500/10",
  chartPrimary:       "bg-blue-400",
  chartSecondary:     "bg-gray-500",
  chartTertiary:      "bg-emerald-400",
  chartQuaternary:    "bg-purple-400",
  stageProspecting:   "bg-purple-400",
  stageQualification: "bg-blue-400",
  stageProposal:      "bg-cyan-400",
  stageNegotiation:   "bg-amber-400",
  stageClosedWon:     "bg-emerald-400",
  stageClosedLost:    "bg-red-400",
  priorityHigh:       "text-red-400",
  priorityHighBg:     "bg-red-500/10 border-red-500/20",
  priorityMedium:     "text-amber-400",
  priorityMediumBg:   "bg-amber-500/10 border-amber-500/20",
  priorityLow:        "text-gray-400",
  priorityLowBg:      "bg-gray-500/10 border-gray-500/20",
  tableHeader:        "text-gray-400",
  tableRowHover:      "hover:bg-gray-800",
  tableBorder:        "border-gray-800",
  inputBg:            "bg-gray-900",
  inputBorder:        "border-gray-700",
  inputFocus:         "focus:ring-blue-400/50",
  placeholder:        "placeholder-gray-500",
  overlay:            "bg-black/70",
  modalBg:            "bg-gray-900",
  modalBorder:        "border-gray-800",
  scrollbar:          "scrollbar-thumb-gray-700",
  scrollbarHover:     "hover:scrollbar-thumb-gray-600",
  statusBarStyle:     "light-content",
};

// ✅ THE FIX: ThemeContext.Provider always wraps children
const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [accentTheme, setAccentTheme] = useState("blue");
  const [density, setDensity] = useState("comfortable");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedDark = localStorage.getItem("dark-mode");
    if (storedDark === "true") setIsDarkMode(true);
    
    const storedAccent = localStorage.getItem("accent-theme");
    if (storedAccent) setAccentTheme(storedAccent);
    
    const storedDensity = localStorage.getItem("density");
    if (storedDensity) setDensity(storedDensity);
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.toggle("dark", isDarkMode);
    }
  }, [isDarkMode, mounted]);

  const toggleIsDarkMode = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("dark-mode", String(next));
      return next;
    });
  };

  const handleSetAccentTheme = (theme: string) => {
    setAccentTheme(theme);
    localStorage.setItem("accent-theme", theme);
  };

  const handleSetDensity = (d: string) => {
    setDensity(d);
    localStorage.setItem("density", d);
  };

  const color = { ...(isDarkMode ? darkColors : lightColors) };
  if (accentTheme === "purple") {
    color.accent = isDarkMode ? "bg-purple-500" : "bg-purple-600";
    color.accentText = isDarkMode ? "text-purple-400" : "text-purple-600";
  } else if (accentTheme === "emerald") {
    color.accent = isDarkMode ? "bg-emerald-500" : "bg-emerald-600";
    color.accentText = isDarkMode ? "text-emerald-400" : "text-emerald-600";
  } else if (accentTheme === "rose") {
    color.accent = isDarkMode ? "bg-rose-500" : "bg-rose-600";
    color.accentText = isDarkMode ? "text-rose-400" : "text-rose-600";
  } else if (accentTheme === "amber") {
    color.accent = isDarkMode ? "bg-amber-500" : "bg-amber-600";
    color.accentText = isDarkMode ? "text-amber-400" : "text-amber-600";
  }

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleIsDarkMode, color, accentTheme, setAccentTheme: handleSetAccentTheme, density, setDensity: handleSetDensity }}>
      {!mounted
        ? <div style={{ visibility: "hidden" }}>{children}</div>
        : children
      }
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};

export default ThemeProvider;