"use client";

import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import {
  User,
  Bell,
  Shield,
  Palette,
  Users,
  CreditCard,
  Globe,
  ChevronRight,
  Camera,
  Mail,
  Phone,
  Building2,
  MapPin,
  CheckCircle2,
  ToggleLeft,
  ToggleRight,
  Lock,
  Key,
  Smartphone,
  Eye,
  EyeOff,
  Save,
  Trash2,
  Plus,
  Search,
  MoreHorizontal,
  X,
  AlertTriangle,
  Download,
} from "lucide-react";

export default function SettingsPage() {
  const { isDarkMode, toggleIsDarkMode, color } = useTheme();
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const tabs = [
    { id: "profile", label: "Profile", icon: <User className="w-5 h-5" /> },
    { id: "appearance", label: "Appearance", icon: <Palette className="w-5 h-5" /> },
    { id: "notifications", label: "Notifications", icon: <Bell className="w-5 h-5" /> },
    { id: "security", label: "Security", icon: <Shield className="w-5 h-5" /> },
    { id: "team", label: "Team", icon: <Users className="w-5 h-5" /> },
    { id: "billing", label: "Billing", icon: <CreditCard className="w-5 h-5" /> },
  ];

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative w-12 h-7 rounded-full transition-colors ${enabled ? color.accent : "bg-gray-300 dark:bg-gray-700"}`}
    >
      <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${enabled ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className={`text-sm ${color.textMuted}`}>Manage your account preferences and workspace</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-64 flex-shrink-0">
          <div className={`space-y-1 p-2 rounded-2xl border ${color.border} ${color.card}`}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? `${color.accent} bg-opacity-10 ${color.navTextActive}`
                    : `${color.navText} ${color.navTextHover}`
                }`}
              >
                {tab.icon}
                <span className="flex-1 text-left">{tab.label}</span>
                <ChevronRight className={`w-4 h-4 ${activeTab === tab.id ? "opacity-100" : "opacity-0"}`} />
              </button>
            ))}
          </div>

          {/* Danger Zone */}
          <div className={`mt-4 p-4 rounded-2xl border ${color.border} ${color.dangerBg}`}>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className={`w-4 h-4 ${color.danger}`} />
              <span className={`text-sm font-semibold ${color.danger}`}>Danger Zone</span>
            </div>
            <p className={`text-xs ${color.textMuted} mb-3`}>Destructive actions for your account</p>
            <button className={`w-full py-2 rounded-lg text-xs font-medium border ${color.danger} ${color.dangerBg} hover:opacity-80 transition-opacity flex items-center justify-center gap-2`}>
              <Trash2 className="w-3 h-3" />
              Delete Account
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          {/* Save Success Toast */}
          {saveSuccess && (
            <div className={`mb-4 p-4 rounded-xl ${color.successBg} ${color.success} flex items-center gap-2 animate-pulse`}>
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-medium">Changes saved successfully!</span>
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Profile Information</h2>
                
                {/* Avatar */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className={`w-20 h-20 rounded-full ${color.accent} flex items-center justify-center text-white text-2xl font-bold`}>
                      JD
                    </div>
                    <button className={`absolute bottom-0 right-0 p-2 rounded-full ${color.btnPrimary} shadow-lg`}>
                      <Camera className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  <div>
                    <h3 className="font-semibold">John Doe</h3>
                    <p className={`text-sm ${color.textMuted}`}>Sales Manager</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Full Name</label>
                    <input
                      type="text"
                      defaultValue="John Doe"
                      className={`w-full px-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Email</label>
                    <div className="relative">
                      <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                      <input
                        type="email"
                        defaultValue="john.doe@salemate.io"
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Phone</label>
                    <div className="relative">
                      <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                      <input
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Company</label>
                    <div className="relative">
                      <Building2 className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                      <input
                        type="text"
                        defaultValue="SaleMate Inc"
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Location</label>
                    <div className="relative">
                      <MapPin className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                      <input
                        type="text"
                        defaultValue="San Francisco, CA"
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Bio</label>
                    <textarea
                      rows={3}
                      defaultValue="Sales professional with 8+ years of experience in B2B SaaS. Passionate about building relationships and closing deals."
                      className={`w-full px-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus} resize-none`}
                    />
                  </div>
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-4">Timezone & Language</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Timezone</label>
                    <select className={`w-full px-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}>
                      <option>Pacific Time (PT)</option>
                      <option>Eastern Time (ET)</option>
                      <option>Central European Time (CET)</option>
                      <option>Asia/Tokyo (JST)</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Language</label>
                    <select className={`w-full px-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}>
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                      <option>Japanese</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Tab */}
          {activeTab === "appearance" && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Theme</h2>
                <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200/20">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${color.accent} bg-opacity-10`}>
                      <Palette className={`w-5 h-5 ${color.accentText}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Dark Mode</p>
                      <p className={`text-xs ${color.textMuted}`}>Toggle between light and dark themes</p>
                    </div>
                  </div>
                  <Toggle enabled={isDarkMode} onChange={toggleIsDarkMode} />
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Accent Color</h2>
                <div className="flex gap-3">
                  {[
                    { name: "Blue", class: "bg-blue-500", text: "text-blue-500" },
                    { name: "Purple", class: "bg-purple-500", text: "text-purple-500" },
                    { name: "Emerald", class: "bg-emerald-500", text: "text-emerald-500" },
                    { name: "Rose", class: "bg-rose-500", text: "text-rose-500" },
                    { name: "Amber", class: "bg-amber-500", text: "text-amber-500" },
                  ].map((c) => (
                    <button
                      key={c.name}
                      className={`w-10 h-10 rounded-full ${c.class} ring-2 ring-offset-2 ring-offset-transparent transition-all hover:scale-110 ${c.name === "Blue" ? "ring-white" : "ring-transparent"}`}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Density</h2>
                <div className="flex gap-3">
                  {["Compact", "Comfortable", "Spacious"].map((d) => (
                    <button
                      key={d}
                      className={`flex-1 py-3 rounded-xl text-sm font-medium border transition-all ${
                        d === "Comfortable"
                          ? `${color.btnPrimary}`
                          : `${color.btnGhost} ${color.btnGhostHover}`
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Email Notifications</h2>
                <div className="space-y-4">
                  {[
                    { label: "Deal Updates", desc: "When a deal moves to a new stage", enabled: true },
                    { label: "New Leads", desc: "When a new lead is assigned to you", enabled: true },
                    { label: "Task Reminders", desc: "Upcoming tasks and follow-ups", enabled: false },
                    { label: "Team Mentions", desc: "When someone mentions you in a comment", enabled: true },
                    { label: "Weekly Reports", desc: "Weekly performance summary", enabled: true },
                    { label: "Product Updates", desc: "New features and improvements", enabled: false },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-3 border-b last:border-0 border-gray-200/20">
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className={`text-xs ${color.textMuted}`}>{item.desc}</p>
                      </div>
                      <Toggle enabled={item.enabled} onChange={() => {}} />
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Push Notifications</h2>
                <div className="space-y-4">
                  {[
                    { label: "Browser Notifications", desc: "Show desktop notifications", enabled: true },
                    { label: "Mobile Push", desc: "Send push to mobile app", enabled: false },
                    { label: "Sound Alerts", desc: "Play sound for urgent notifications", enabled: true },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-3 border-b last:border-0 border-gray-200/20">
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className={`text-xs ${color.textMuted}`}>{item.desc}</p>
                      </div>
                      <Toggle enabled={item.enabled} onChange={() => {}} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Change Password</h2>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Current Password</label>
                    <div className="relative">
                      <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter current password"
                        className={`w-full pl-10 pr-12 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                      />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className={`absolute right-3 top-1/2 -translate-y-1/2 ${color.textMuted}`}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>New Password</label>
                    <div className="relative">
                      <Key className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                      <input
                        type="password"
                        placeholder="Enter new password"
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Confirm New Password</label>
                    <input
                      type="password"
                      placeholder="Confirm new password"
                      className={`w-full px-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                    />
                  </div>
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Two-Factor Authentication</h2>
                <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200/20">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${color.successBg}`}>
                      <Shield className={`w-5 h-5 ${color.success}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Authenticator App</p>
                      <p className={`text-xs ${color.textMuted}`}>Google Authenticator configured</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${color.successBg} ${color.success}`}>
                    Enabled
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between p-4 rounded-xl border border-gray-200/20">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${color.dangerBg}`}>
                      <Smartphone className={`w-5 h-5 ${color.danger}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">SMS Authentication</p>
                      <p className={`text-xs ${color.textMuted}`}>+1 (555) •••• 4567</p>
                    </div>
                  </div>
                  <button className={`px-3 py-1.5 rounded-lg text-xs font-medium ${color.btnPrimary} ${color.btnPrimaryHover}`}>
                    Enable
                  </button>
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Active Sessions</h2>
                <div className="space-y-3">
                  {[
                    { device: "Chrome on macOS", location: "San Francisco, CA", current: true, time: "Active now" },
                    { device: "Safari on iPhone", location: "San Francisco, CA", current: false, time: "2h ago" },
                    { device: "Firefox on Windows", location: "New York, NY", current: false, time: "1d ago" },
                  ].map((session, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-gray-200/20">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${session.current ? color.success : color.textMuted}`} />
                        <div>
                          <p className="text-sm font-medium">{session.device}</p>
                          <p className={`text-xs ${color.textMuted}`}>{session.location} · {session.time}</p>
                        </div>
                      </div>
                      {!session.current && (
                        <button className={`text-xs ${color.danger} hover:opacity-80`}>
                          Revoke
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Team Tab */}
          {activeTab === "team" && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">Team Members</h2>
                  <button className={`px-4 py-2 rounded-lg text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover} flex items-center gap-2`}>
                    <Plus className="w-4 h-4" />
                    Invite Member
                  </button>
                </div>

                <div className="relative mb-4">
                  <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                  <input
                    type="text"
                    placeholder="Search team members..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus} ${color.placeholder}`}
                  />
                </div>

                <div className="space-y-3">
                  {[
                    { name: "Sarah Chen", email: "sarah@salemate.io", role: "Admin", status: "active", avatar: "SC", deals: 24 },
                    { name: "Marcus Johnson", email: "marcus@salemate.io", role: "Manager", status: "active", avatar: "MJ", deals: 19 },
                    { name: "Elena Rodriguez", email: "elena@salemate.io", role: "Manager", status: "active", avatar: "ER", deals: 31 },
                    { name: "David Kim", email: "david@salemate.io", role: "Member", status: "away", avatar: "DK", deals: 16 },
                    { name: "Lisa Park", email: "lisa@salemate.io", role: "Member", status: "offline", avatar: "LP", deals: 22 },
                  ].map((member) => (
                    <div key={member.email} className={`flex items-center justify-between p-4 rounded-xl border ${color.border} ${color.bg} ${color.cardHover} transition-all`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${color.accent} flex items-center justify-center text-white text-sm font-bold`}>
                          {member.avatar}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className={`text-xs ${color.textMuted}`}>{member.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`text-xs ${color.textMuted}`}>{member.deals} deals</span>
                        <select
                          defaultValue={member.role}
                          className={`text-xs px-2 py-1 rounded-lg border ${color.border} ${color.inputBg} ${color.text}`}
                        >
                          <option>Admin</option>
                          <option>Manager</option>
                          <option>Member</option>
                        </select>
                        <div className={`w-2 h-2 rounded-full ${
                          member.status === "active" ? "bg-emerald-500" :
                          member.status === "away" ? "bg-amber-500" :
                          "bg-gray-400"
                        }`} />
                        <button className={`p-1.5 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-4">Roles & Permissions</h2>
                <div className="space-y-3">
                  {[
                    { role: "Admin", desc: "Full access to all features and settings", count: 1 },
                    { role: "Manager", desc: "Can manage deals, contacts, and team members", count: 2 },
                    { role: "Member", desc: "Can manage own deals and contacts only", count: 2 },
                    { role: "Viewer", desc: "Read-only access to reports and dashboards", count: 0 },
                  ].map((r) => (
                    <div key={r.role} className="flex items-center justify-between p-3 rounded-xl border border-gray-200/20">
                      <div>
                        <p className="text-sm font-medium">{r.role}</p>
                        <p className={`text-xs ${color.textMuted}`}>{r.desc}</p>
                      </div>
                      <span className={`text-xs ${color.textMuted}`}>{r.count} members</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Billing Tab */}
          {activeTab === "billing" && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold">Current Plan</h2>
                    <p className={`text-sm ${color.textMuted}`}>Your subscription renews on June 15, 2026</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${color.successBg} ${color.success}`}>
                    Active
                  </span>
                </div>

                <div className={`p-6 rounded-xl border ${color.accentText} border-opacity-20 bg-opacity-5 ${color.accent} relative overflow-hidden`}>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-1">Professional</h3>
                    <p className={`text-sm ${color.textMuted} mb-4`}>$79/user/month · 5 users</p>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <div className="text-2xl font-bold">5</div>
                        <div className={`text-xs ${color.textMuted}`}>Team Seats</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">50K</div>
                        <div className={`text-xs ${color.textMuted}`}>Contacts</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">∞</div>
                        <div className={`text-xs ${color.textMuted}`}>Deals</div>
                      </div>
                    </div>
                    <button className={`px-4 py-2 rounded-lg text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover}`}>
                      Upgrade Plan
                    </button>
                  </div>
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Payment Method</h2>
                <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                      VISA
                    </div>
                    <div>
                      <p className="text-sm font-medium">•••• •••• •••• 4242</p>
                      <p className={`text-xs ${color.textMuted}`}>Expires 12/27</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-md text-xs ${color.successBg} ${color.success}`}>Default</span>
                </div>
                <button className={`mt-3 px-4 py-2 rounded-lg text-sm font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center gap-2`}>
                  <Plus className="w-4 h-4" />
                  Add Payment Method
                </button>
              </div>

              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Billing History</h2>
                <div className="space-y-3">
                  {[
                    { date: "May 1, 2026", amount: "$395.00", status: "Paid", invoice: "#INV-2026-005" },
                    { date: "Apr 1, 2026", amount: "$395.00", status: "Paid", invoice: "#INV-2026-004" },
                    { date: "Mar 1, 2026", amount: "$395.00", status: "Paid", invoice: "#INV-2026-003" },
                    { date: "Feb 1, 2026", amount: "$395.00", status: "Paid", invoice: "#INV-2026-002" },
                  ].map((bill) => (
                    <div key={bill.invoice} className="flex items-center justify-between p-3 rounded-xl border border-gray-200/20">
                      <div>
                        <p className="text-sm font-medium">{bill.date}</p>
                        <p className={`text-xs ${color.textMuted}`}>{bill.invoice}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold">{bill.amount}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${color.successBg} ${color.success}`}>
                          {bill.status}
                        </span>
                        <button className={`p-1.5 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSave}
              className={`px-6 py-3 rounded-xl text-sm font-semibold ${color.btnPrimary} ${color.btnPrimaryHover} flex items-center gap-2`}
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}