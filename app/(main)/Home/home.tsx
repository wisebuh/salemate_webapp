"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/hooks/useTheme";
import {
  BarChart3,
  TrendingUp,
  Users,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
  Moon,
  Sun,
  Star,
  Play,
  Globe,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { isDarkMode, toggleIsDarkMode, color } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How it Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  const features = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Pipeline Management",
      desc: "Visualize your entire sales pipeline with drag-and-drop deal stages and real-time revenue forecasting.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Contact Intelligence",
      desc: "AI-powered contact enrichment that automatically gathers social profiles, company data, and interaction history.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Workflow Automation",
      desc: "Automate repetitive tasks with smart triggers. Send follow-ups, update stages, and notify teams automatically.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Advanced Analytics",
      desc: "Deep-dive reports with customizable dashboards. Track conversion rates, team performance, and revenue trends.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Enterprise Security",
      desc: "SOC 2 Type II compliant with end-to-end encryption, SSO, and granular role-based access controls.",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Multi-Currency & Multi-Language",
      desc: "Sell globally with automatic currency conversion and localized interfaces for 40+ languages.",
    },
  ];

  const tabs = [
    { label: "Pipeline View", img: "pipeline" },
    { label: "Contact Profile", img: "contact" },
    { label: "Revenue Forecast", img: "forecast" },
  ];

  const pricing = [
    {
      name: "Starter",
      price: "$29",
      period: "/user/month",
      desc: "Perfect for small teams getting started",
      features: ["Up to 5 users", "1,000 contacts", "Basic reporting", "Email integration", "Mobile app"],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Professional",
      price: "$79",
      period: "/user/month",
      desc: "For growing teams that need more power",
      features: ["Unlimited users", "50,000 contacts", "Advanced analytics", "Workflow automation", "API access", "Priority support"],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      desc: "For large organizations with custom needs",
      features: ["Everything in Pro", "Dedicated success manager", "Custom integrations", "SSO & advanced security", "SLA guarantee", "On-premise option"],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "VP of Sales, TechFlow",
      content: "SaleMate increased our close rate by 34% in the first quarter. The pipeline visualization alone is worth the subscription.",
      avatar: "SC",
    },
    {
      name: "Marcus Johnson",
      role: "Sales Director, CloudNine",
      content: "We migrated from Salesforce and never looked back. The automation features save our team 15 hours per week.",
      avatar: "MJ",
    },
    {
      name: "Elena Rodriguez",
      role: "CEO, GrowthLabs",
      content: "The analytics dashboard gives me insights I never had before. I can finally see where every dollar comes from.",
      avatar: "ER",
    },
  ];

  return (
    <div className={`min-h-screen ${color.bg} ${color.text} transition-colors duration-300`}>
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 ${color.navBg} ${color.navBorder} border-b transition-all duration-300 ${scrolled ? "shadow-lg" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 ${color.accent} rounded-lg flex items-center justify-center`}>
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">SaleMate</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className={`text-sm font-medium ${color.navText} ${color.navTextHover} transition-colors`}>
                  {link.name}
                </a>
              ))}
              <button onClick={toggleIsDarkMode} className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover} transition-all`}>
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <Link href="/Dashboard">
                <button className={`px-5 py-2 rounded-lg text-sm font-semibold ${color.btnPrimary} ${color.btnPrimaryHover} transition-all`}>
                  Get Started
                </button>
              </Link>
            </div>

            <div className="md:hidden flex items-center gap-2">
              <button onClick={toggleIsDarkMode} className={`p-2 rounded-lg ${color.btnGhost}`}>
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={`p-2 rounded-lg ${color.btnGhost}`}>
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className={`md:hidden ${color.mobileMenuBg} border-t ${color.border} px-4 py-6 space-y-4`}>
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className={`block text-base font-medium ${color.navText} ${color.navTextHover}`}>
                {link.name}
              </a>
            ))}
            <Link href="/Dashboard" className="block w-full">
              <button className={`w-full mt-4 px-5 py-3 rounded-lg text-sm font-semibold ${color.btnPrimary} ${color.btnPrimaryHover}`}>
                Get Started
              </button>
            </Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
            <Star className="w-4 h-4 text-blue-500" />
            <span className={`text-sm font-medium ${color.accentText}`}>Trusted by 10,000+ sales teams worldwide</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Close More Deals,
            <br />
            <span className={color.accentText}>Faster Than Ever</span>
          </h1>

          <p className={`text-lg sm:text-xl ${color.textMuted} max-w-2xl mx-auto mb-10 leading-relaxed`}>
            The intelligent CRM that automates your busywork, predicts your pipeline, and helps your team focus on what matters most.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/Dashboard">
              <button className={`px-8 py-4 rounded-xl text-base font-semibold ${color.btnPrimary} ${color.btnPrimaryHover} transition-all flex items-center gap-2 shadow-lg shadow-blue-500/25`}>
                Start Free 14-Day Trial
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <button className={`px-8 py-4 rounded-xl text-base font-semibold ${color.btnGhost} ${color.btnGhostHover} transition-all flex items-center gap-2`}>
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>

          {/* Dashboard Preview */}
          <div className={`relative rounded-2xl ${color.card} border ${color.border} p-2 shadow-2xl max-w-5xl mx-auto overflow-hidden`}>
            <div className={`rounded-xl ${isDarkMode ? "bg-gray-900" : "bg-gray-50"} p-6`}>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className={`${isDarkMode ? "bg-gray-800" : "bg-white"} rounded-lg p-4 border ${color.border}`}>
                    <div className={`h-2 w-20 ${isDarkMode ? "bg-gray-700" : "bg-gray-200"} rounded mb-3`} />
                    <div className={`h-8 w-32 ${isDarkMode ? "bg-gray-700" : "bg-gray-200"} rounded mb-2`} />
                    <div className={`h-2 w-full ${isDarkMode ? "bg-gray-700" : "bg-gray-200"} rounded`} />
                  </div>
                ))}
              </div>
              <div className={`mt-4 h-48 ${isDarkMode ? "bg-gray-800" : "bg-white"} rounded-lg border ${color.border} p-4`}>
                <div className="flex items-end justify-between h-full gap-2">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
                    <div key={i} className={`w-full rounded-t ${color.accent}`} style={{ height: `${h}%`, opacity: 0.3 + (h / 200) }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className={`py-20 ${color.card}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything You Need to Win</h2>
            <p className={`text-lg ${color.textMuted} max-w-2xl mx-auto`}>Powerful features designed to streamline your sales process.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div key={i} className={`group p-6 rounded-2xl border ${color.border} ${color.bg} ${color.cardHover} transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}>
                <div className={`w-12 h-12 ${color.accent} bg-opacity-10 rounded-xl flex items-center justify-center mb-4 ${color.accentText}`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className={`text-sm ${color.textMuted} leading-relaxed`}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">See It In Action</h2>
            <p className={`text-lg ${color.textMuted}`}>Explore how SaleMate transforms your workflow</p>
          </div>
          <div className="flex justify-center mb-8">
            <div className={`inline-flex p-1 rounded-xl border ${color.border} ${color.card}`}>
              {tabs.map((tab, i) => (
                <button key={i} onClick={() => setActiveTab(i)} className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === i ? `${color.btnPrimary} shadow-sm` : `${color.navText} ${color.navTextHover}`}`}>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className={`rounded-2xl border ${color.border} ${color.card} p-8 shadow-xl`}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">
                  {activeTab === 0 && "Visual Pipeline Management"}
                  {activeTab === 1 && "360° Contact Intelligence"}
                  {activeTab === 2 && "Predictive Revenue Forecasting"}
                </h3>
                <p className={`${color.textMuted} leading-relaxed`}>
                  {activeTab === 0 && "Drag and drop deals between stages. Get instant visibility into bottlenecks, forecast accuracy, and team performance."}
                  {activeTab === 1 && "Every contact comes alive with automatic enrichment. See social profiles, company news, past interactions, and AI-suggested talking points."}
                  {activeTab === 2 && "Our ML models analyze historical data, seasonality, and pipeline velocity to predict revenue with 94% accuracy."}
                </p>
                <ul className="space-y-3">
                  {[1, 2, 3].map((_, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className={`w-5 h-5 ${color.accentText}`} />
                      <span className="text-sm">
                        {activeTab === 0 && ["Customizable stages", "Weighted forecasting", "Team activity feed"][i]}
                        {activeTab === 1 && ["Auto-enrichment", "Interaction timeline", "Relationship scoring"][i]}
                        {activeTab === 2 && ["Scenario modeling", "Quota planning", "Trend analysis"][i]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`rounded-xl ${isDarkMode ? "bg-gray-900" : "bg-gray-100"} p-6 h-80 flex items-center justify-center border ${color.border}`}>
                <div className="text-center">
                  <div className={`w-20 h-20 ${color.accent} rounded-2xl mx-auto mb-4 flex items-center justify-center opacity-20`}>
                    {activeTab === 0 && <BarChart3 className="w-10 h-10" />}
                    {activeTab === 1 && <Users className="w-10 h-10" />}
                    {activeTab === 2 && <TrendingUp className="w-10 h-10" />}
                  </div>
                  <p className={`text-sm ${color.textMuted}`}>Interactive Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={`py-20 ${color.card}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className={`text-lg ${color.textMuted}`}>Start free, scale as you grow</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan, i) => (
              <div key={i} className={`relative rounded-2xl border ${color.border} ${color.bg} p-8 ${plan.popular ? "ring-2 ring-blue-500 shadow-xl shadow-blue-500/10" : ""}`}>
                {plan.popular && <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 ${color.accent} text-white text-xs font-bold rounded-full`}>MOST POPULAR</div>}
                <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={`text-sm ${color.textMuted}`}>{plan.period}</span>
                </div>
                <p className={`text-sm ${color.textMuted} mb-6`}>{plan.desc}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className={`w-4 h-4 ${color.accentText}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${plan.popular ? `${color.btnPrimary} ${color.btnPrimaryHover}` : `${color.btnGhost} ${color.btnGhostHover}`}`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Loved by Sales Teams</h2>
            <p className={`text-lg ${color.textMuted}`}>See what our customers have to say</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className={`p-6 rounded-2xl border ${color.border} ${color.card} ${color.cardHover} transition-all`}>
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className={`mb-6 leading-relaxed ${color.textMuted}`}>&ldquo;{t.content}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${color.accent} rounded-full flex items-center justify-center text-white text-sm font-bold`}>{t.avatar}</div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className={`text-xs ${color.textMuted}`}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-20 px-4 ${color.card}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Supercharge Your Sales?</h2>
          <p className={`text-lg ${color.textMuted} mb-8`}>Join 10,000+ teams already closing more deals with SaleMate.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/Dashboard">
              <button className={`px-8 py-4 rounded-xl text-base font-semibold ${color.btnPrimary} ${color.btnPrimaryHover} transition-all flex items-center gap-2 shadow-lg shadow-blue-500/25`}>
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <button className={`px-8 py-4 rounded-xl text-base font-semibold ${color.btnGhost} ${color.btnGhostHover} transition-all`}>
              Talk to Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t ${color.border} py-12 px-4`}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className={`w-8 h-8 ${color.accent} rounded-lg flex items-center justify-center`}>
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">SaleMate</span>
            </div>
            <p className={`text-sm ${color.textMuted}`}>The modern CRM for high-velocity sales teams.</p>
          </div>
          {[
            { title: "Product", links: ["Features", "Integrations", "Pricing", "Changelog"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
            { title: "Legal", links: ["Privacy", "Terms", "Security"] },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="font-semibold mb-4 text-sm">{col.title}</h4>
              <ul className={`space-y-2 text-sm ${color.textMuted}`}>
                {col.links.map((l) => <li key={l} className={`cursor-pointer ${color.navTextHover}`}>{l}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className={`max-w-7xl mx-auto mt-12 pt-8 border-t ${color.border} text-center text-sm ${color.textMuted}`}>
          © 2026 SaleMate. All rights reserved.
        </div>
      </footer>
    </div>
  );
}