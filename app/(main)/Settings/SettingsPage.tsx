"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/hooks/useTheme";
import { auth, db } from "@/lib/firebase";
import { updateProfile, RecaptchaVerifier, linkWithPhoneNumber, ConfirmationResult, signOut, deleteUser, EmailAuthProvider, reauthenticateWithCredential, updatePassword } from "firebase/auth";
import { useRouter } from "next/navigation";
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
  const { isDarkMode, toggleIsDarkMode, color, accentTheme, setAccentTheme, density, setDensity } = useTheme();
  const user = auth.currentUser;
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);

  // Profile Form State
  const [profileForm, setProfileForm] = useState({
    displayName: user?.displayName || "",
    phoneNumber: user?.phoneNumber || "",
    company: "",
    location: "",
    bio: "",
    timezone: "Pacific Time (PT)",
    language: "English (US)",
    role: "admin"
  });

  // SMS Verification State
  const [showSmsModal, setShowSmsModal] = useState(false);
  const [smsCode, setSmsCode] = useState("");
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState("");

  // Password State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
      try {
        const docRef = doc(db, "users", user.uid);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          setProfileForm(prev => ({
            ...prev,
            displayName: user.displayName || data.name || "",
            phoneNumber: user.phoneNumber || data.phone || "",
            company: data.company || "",
            location: data.location || "",
            bio: data.bio || "",
            timezone: data.timezone || "Pacific Time (PT)",
            language: data.language || "English (US)",
            role: data.role || "member"
          }));
        }
      } catch (err) {
        console.error("Error fetching profile", err);
      } finally {
        setIsLoadingProfile(false);
      }
    };
    fetchProfile();
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setProfileForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: <User className="w-5 h-5" /> },
    { id: "appearance", label: "Appearance", icon: <Palette className="w-5 h-5" /> },
    { id: "notifications", label: "Notifications", icon: <Bell className="w-5 h-5" /> },
    { id: "security", label: "Security", icon: <Shield className="w-5 h-5" /> },
    ...(profileForm.role === "admin" ? [{ id: "team", label: "Team", icon: <Users className="w-5 h-5" /> }] : []),
    { id: "billing", label: "Billing", icon: <CreditCard className="w-5 h-5" /> },
  ];

  const setupRecaptcha = () => {
    if (!(window as any).recaptchaVerifier) {
      (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
      });
    }
  };

  const handleSendCode = async () => {
    if (!user || !profileForm.phoneNumber) return;
    setVerificationError("");
    setIsVerifying(true);
    try {
      setupRecaptcha();
      const appVerifier = (window as any).recaptchaVerifier;
      const result = await linkWithPhoneNumber(user, profileForm.phoneNumber, appVerifier);
      setConfirmationResult(result);
      setShowSmsModal(true);
    } catch (err: any) {
      console.error(err);
      setVerificationError(err.message || "Failed to send verification code.");
      if ((window as any).recaptchaVerifier) {
         (window as any).recaptchaVerifier.clear();
         (window as any).recaptchaVerifier = undefined;
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleVerifyCode = async () => {
    if (!confirmationResult || !smsCode) return;
    setIsVerifying(true);
    setVerificationError("");
    try {
      await confirmationResult.confirm(smsCode);
      setShowSmsModal(false);
      setSmsCode("");
      
      await setDoc(doc(db, "users", user!.uid), {
        phone: profileForm.phoneNumber
      }, { merge: true });

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err: any) {
      console.error(err);
      setVerificationError("Invalid or expired code.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSave = async () => {
    if (activeTab === "profile" && user) {
      setIsSaving(true);
      try {
        await updateProfile(user, { displayName: profileForm.displayName });
        await setDoc(doc(db, "users", user.uid), {
          name: profileForm.displayName,
          company: profileForm.company,
          location: profileForm.location,
          bio: profileForm.bio,
          timezone: profileForm.timezone,
          language: profileForm.language
        }, { merge: true });
        
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } catch (err) {
        console.error("Error saving profile", err);
      } finally {
        setIsSaving(false);
      }
    } else {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/Login");
    } catch (err) {
      console.error("Error signing out", err);
    }
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    const confirmed = window.confirm("Are you sure you want to permanently delete your account? This action cannot be undone.");
    if (!confirmed) return;
    try {
      await deleteUser(user);
      router.push("/SignUp");
    } catch (err: any) {
      console.error("Error deleting user", err);
      if (err.code === "auth/requires-recent-login") {
        alert("For security reasons, please log out and log back in to verify your identity before deleting your account.");
      } else {
        alert(err.message);
      }
    }
  };

  const handleChangePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }
    if (!user || !user.email) return;

    setIsUpdatingPassword(true);
    setPasswordError("");
    setPasswordSuccess(false);

    try {
      const credential = EmailAuthProvider.credential(user.email, passwordForm.currentPassword);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, passwordForm.newPassword);
      
      setPasswordSuccess(true);
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => setPasswordSuccess(false), 3000);
    } catch (err: any) {
      console.error(err);
      if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password") {
        setPasswordError("Incorrect current password.");
      } else {
        setPasswordError(err.message);
      }
    } finally {
      setIsUpdatingPassword(false);
    }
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
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className={`text-sm ${color.textMuted}`}>Manage your account preferences and workspace</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 shrink-0">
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

          <div className="mt-4">
            <button 
              onClick={handleLogout}
              className={`w-full py-2.5 rounded-xl text-sm font-medium border border-gray-200/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2`}
            >
              Log Out
            </button>
          </div>

          <div className={`mt-4 p-4 rounded-2xl border ${color.border} ${color.dangerBg}`}>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className={`w-4 h-4 ${color.danger}`} />
              <span className={`text-sm font-semibold ${color.danger}`}>Danger Zone</span>
            </div>
            <p className={`text-xs ${color.textMuted} mb-3`}>Destructive actions for your account</p>
            <button 
              onClick={handleDeleteAccount}
              className={`w-full py-2 rounded-lg text-xs font-medium border ${color.danger} ${color.dangerBg} hover:opacity-80 transition-opacity flex items-center justify-center gap-2`}
            >
              <Trash2 className="w-3 h-3" />
              Delete Account
            </button>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          {saveSuccess && (
            <div className={`mb-4 p-4 rounded-xl ${color.successBg} ${color.success} flex items-center gap-2 animate-pulse`}>
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-medium">Changes saved successfully!</span>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Profile Information</h2>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className={`w-20 h-20 rounded-full ${color.accent} flex items-center justify-center text-white text-2xl font-bold`}>
                      {user?.photoURL?(<img src={user.photoURL} alt="" />):(<User />)}
                    </div>
                    <button className={`absolute bottom-0 right-0 p-2 rounded-full ${color.btnPrimary} shadow-lg`}>
                      <Camera className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  <div>
                    <h3 className="font-semibold">{profileForm.displayName || "User"}</h3>
                    <p className={`text-sm ${color.textMuted}`}>Sales Manager</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Full Name</label>
                    <input
                      type="text"
                      name="displayName"
                      value={profileForm.displayName}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Email</label>
                    <div className="relative">
                      <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                      <input
                        type="email"
                        readOnly
                        value={user?.email || ""}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} opacity-70 cursor-not-allowed`}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Phone</label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                        <input
                          type="tel"
                          name="phoneNumber"
                          value={profileForm.phoneNumber}
                          onChange={handleChange}
                          placeholder="+1234567890"
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                        />
                      </div>
                      {user?.phoneNumber !== profileForm.phoneNumber && profileForm.phoneNumber && (
                        <button 
                          onClick={handleSendCode} 
                          disabled={isVerifying}
                          className={`px-4 py-2 rounded-xl text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover} disabled:opacity-50`}
                        >
                          {isVerifying ? "Sending..." : "Verify"}
                        </button>
                      )}
                    </div>
                    <div id="recaptcha-container"></div>
                    {verificationError && <p className="text-xs text-red-500 mt-1">{verificationError}</p>}
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Company</label>
                    <div className="relative">
                      <Building2 className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                      <input
                        type="text"
                        name="company"
                        value={profileForm.company}
                        onChange={handleChange}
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
                        name="location"
                        value={profileForm.location}
                        onChange={handleChange}
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Bio</label>
                    <textarea
                      rows={3}
                      name="bio"
                      value={profileForm.bio}
                      onChange={handleChange}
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
                    <select name="timezone" value={profileForm.timezone} onChange={handleChange} className={`w-full px-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}>
                      <option value="Pacific Time (PT)">Pacific Time (PT)</option>
                      <option value="Eastern Time (ET)">Eastern Time (ET)</option>
                      <option value="Central European Time (CET)">Central European Time (CET)</option>
                      <option value="Asia/Tokyo (JST)">Asia/Tokyo (JST)</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Language</label>
                    <select name="language" value={profileForm.language} onChange={handleChange} className={`w-full px-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}>
                      <option value="English (US)">English (US)</option>
                      <option value="Spanish">Spanish</option>
                      <option value="French">French</option>
                      <option value="German">German</option>
                      <option value="Japanese">Japanese</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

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
                    { name: "Blue", id: "blue", class: "bg-blue-500", ring: "ring-blue-500" },
                    { name: "Purple", id: "purple", class: "bg-purple-500", ring: "ring-purple-500" },
                    { name: "Emerald", id: "emerald", class: "bg-emerald-500", ring: "ring-emerald-500" },
                    { name: "Rose", id: "rose", class: "bg-rose-500", ring: "ring-rose-500" },
                    { name: "Amber", id: "amber", class: "bg-amber-500", ring: "ring-amber-500" },
                  ].map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setAccentTheme(c.id)}
                      className={`w-10 h-10 rounded-full ${c.class} ring-2 ring-offset-2 ring-offset-transparent transition-all hover:scale-110 ${accentTheme === c.id ? c.ring : "ring-transparent"}`}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Density</h2>
                <div className="flex gap-3">
                  {["compact", "comfortable", "spacious"].map((d) => (
                    <button
                      key={d}
                      onClick={() => setDensity(d)}
                      className={`flex-1 py-3 rounded-xl text-sm font-medium border transition-all capitalize ${
                        density === d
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

          {activeTab === "security" && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border ${color.border} ${color.card}`}>
                <h2 className="text-lg font-semibold mb-6">Change Password</h2>
                <div className="space-y-4 max-w-md">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Current Password</label>
                      <div className="relative">
                        <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter current password"
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm(p => ({ ...p, currentPassword: e.target.value }))}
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
                          value={passwordForm.newPassword}
                          onChange={(e) => setPasswordForm(p => ({ ...p, newPassword: e.target.value }))}
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${color.textMuted}`}>Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="Confirm new password"
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm(p => ({ ...p, confirmPassword: e.target.value }))}
                        className={`w-full px-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
                      />
                    </div>
                  </div>
                  {passwordError && <p className="text-xs text-red-500 mt-3">{passwordError}</p>}
                  {passwordSuccess && <p className="text-xs text-green-500 mt-3">Password updated successfully!</p>}
                  <button 
                    onClick={handleChangePassword}
                    disabled={isUpdatingPassword || !passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword}
                    className={`mt-4 px-4 py-2 rounded-xl text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover} disabled:opacity-50`}
                  >
                    {isUpdatingPassword ? "Updating..." : "Update Password"}
                  </button>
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

      {/* SMS Verification Modal */}
      {showSmsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-sm rounded-2xl p-6 border shadow-2xl ${color.card} ${color.border}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Verify Phone Number</h3>
              <button onClick={() => setShowSmsModal(false)} className={`p-1 rounded-lg ${color.btnGhostHover}`}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className={`text-sm mb-4 ${color.textMuted}`}>
              We've sent a 6-digit verification code to {profileForm.phoneNumber}. Enter it below to verify.
            </p>
            <input
              type="text"
              placeholder="123456"
              value={smsCode}
              onChange={(e) => setSmsCode(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl text-center text-xl tracking-[0.5em] font-mono border mb-2 ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus}`}
              maxLength={6}
            />
            {verificationError && <p className="text-xs text-red-500 mb-4">{verificationError}</p>}
            <button
              onClick={handleVerifyCode}
              disabled={isVerifying || smsCode.length < 6}
              className={`w-full py-3 mt-4 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50`}
            >
              {isVerifying ? "Verifying..." : "Verify Code"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}