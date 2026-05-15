"use client";

import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import {
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  Building2,
  MapPin,
  Star,
  Trash2,
  Edit3,
  ChevronDown,
  ArrowUpDown,
  UserPlus,
  MessageSquare,
  Calendar,
  FileText,
  CheckCircle2,
  X,
  Link as LinkIcon,  // ← Use LinkIcon (alias for Link)
  ExternalLink,      // ← Alternative to Globe
  Download
} from "lucide-react";
export default function ContactPage() {
  const { color } = useTheme();
  const [selectedContact, setSelectedContact] = useState<number | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const contacts = [
    {
      id: 1,
      name: "Sarah Chen",
      email: "sarah.chen@techflow.io",
      phone: "+1 (555) 123-4567",
      company: "TechFlow Inc",
      title: "VP of Sales",
      location: "San Francisco, CA",
      status: "active",
      rating: 5,
      deals: 12,
      revenue: "$284,000",
      lastContact: "2h ago",
      avatar: "SC",
      tags: ["Enterprise", "Decision Maker"],
      social: { linkedin: true, twitter: true },
    },
    {
      id: 2,
      name: "Marcus Johnson",
      email: "marcus@cloudnine.com",
      phone: "+1 (555) 987-6543",
      company: "CloudNine",
      title: "Sales Director",
      location: "New York, NY",
      status: "active",
      rating: 4,
      deals: 8,
      revenue: "$215,000",
      lastContact: "1d ago",
      avatar: "MJ",
      tags: ["Mid-Market", "Influencer"],
      social: { linkedin: true, twitter: false },
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      email: "elena@growthlabs.co",
      phone: "+1 (555) 456-7890",
      company: "GrowthLabs",
      title: "CEO",
      location: "Austin, TX",
      status: "hot",
      rating: 5,
      deals: 15,
      revenue: "$342,000",
      lastContact: "3h ago",
      avatar: "ER",
      tags: ["Enterprise", "Decision Maker", "VIP"],
      social: { linkedin: true, twitter: true },
    },
    {
      id: 4,
      name: "David Kim",
      email: "david.kim@datapulse.net",
      phone: "+1 (555) 234-5678",
      company: "DataPulse",
      title: "Head of Procurement",
      location: "Seattle, WA",
      status: "cold",
      rating: 3,
      deals: 3,
      revenue: "$45,000",
      lastContact: "2w ago",
      avatar: "DK",
      tags: ["SMB", "Evaluator"],
      social: { linkedin: false, twitter: false },
    },
    {
      id: 5,
      name: "Lisa Park",
      email: "lisa@swift-sys.com",
      phone: "+1 (555) 876-5432",
      company: "Swift Systems",
      title: "CTO",
      location: "Boston, MA",
      status: "warm",
      rating: 4,
      deals: 6,
      revenue: "$156,000",
      lastContact: "5d ago",
      avatar: "LP",
      tags: ["Mid-Market", "Technical Buyer"],
      social: { linkedin: true, twitter: true },
    },
    {
      id: 6,
      name: "Tom Harris",
      email: "tom@brightai.io",
      phone: "+1 (555) 345-6789",
      company: "Bright AI",
      title: "Product Manager",
      location: "Chicago, IL",
      status: "active",
      rating: 3,
      deals: 4,
      revenue: "$89,000",
      lastContact: "1w ago",
      avatar: "TH",
      tags: ["Startup", "User"],
      social: { linkedin: true, twitter: false },
    },
    {
      id: 7,
      name: "Anna Lee",
      email: "anna.lee@coredynamics.com",
      phone: "+1 (555) 678-9012",
      company: "Core Dynamics",
      title: "VP of Engineering",
      location: "Denver, CO",
      status: "hot",
      rating: 5,
      deals: 9,
      revenue: "$198,000",
      lastContact: "4h ago",
      avatar: "AL",
      tags: ["Enterprise", "Technical Buyer"],
      social: { linkedin: true, twitter: true },
    },
  ];

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedContactData = selectedContact !== null ? contacts.find((c) => c.id === selectedContact) : null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "hot": return `${color.dangerBg} ${color.danger}`;
      case "warm": return `${color.warningBg} ${color.warning}`;
      case "cold": return `${color.priorityLowBg} ${color.priorityLow}`;
      default: return `${color.successBg} ${color.success}`;
    }
  };

  return (
    <div className="p-6 h-full flex gap-6">
      {/* Contact List */}
      <div className={`flex-1 flex flex-col min-w-0 ${selectedContact ? "hidden lg:flex" : "flex"}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Contacts</h1>
            <p className={`text-sm ${color.textMuted}`}>{contacts.length} total contacts</p>
          </div>
          <div className="flex gap-2">
            <button className={`px-4 py-2 rounded-lg text-sm font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center gap-2`}>
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className={`px-4 py-2 rounded-lg text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover} flex items-center gap-2`}>
              <UserPlus className="w-4 h-4" />
              Add Contact
            </button>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-3 mb-4">
          <div className="relative flex-1">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus} ${color.placeholder}`}
            />
          </div>
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center gap-2`}
          >
            <Filter className="w-4 h-4" />
            Filter
            <ChevronDown className={`w-3 h-3 transition-transform ${filterOpen ? "rotate-180" : ""}`} />
          </button>
        </div>

        {/* Filter Dropdown */}
        {filterOpen && (
          <div className={`mb-4 p-4 rounded-xl border ${color.border} ${color.card} flex gap-4`}>
            {["All", "Active", "Hot", "Warm", "Cold"].map((f) => (
              <button key={f} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${color.btnGhost} ${color.btnGhostHover}`}>
                {f}
              </button>
            ))}
          </div>
        )}

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 overflow-y-auto">
          {filteredContacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => setSelectedContact(contact.id)}
              className={`p-5 rounded-2xl border ${color.border} ${color.bg} ${color.cardHover} cursor-pointer transition-all hover:shadow-lg group`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full ${color.accent} flex items-center justify-center text-white text-sm font-bold`}>
                    {contact.avatar}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{contact.name}</h3>
                    <p className={`text-xs ${color.textMuted}`}>{contact.title}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(contact.status)}`}>
                  {contact.status}
                </span>
              </div>

              <div className={`space-y-2 mb-4 ${color.textMuted} text-xs`}>
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5" />
                  {contact.company}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5" />
                  {contact.location}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5" />
                  {contact.email}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200/20">
                <div className="flex gap-1">
                  {contact.tags.map((tag) => (
                    <span key={tag} className={`px-2 py-0.5 rounded-md text-xs ${color.card} ${color.border} border`}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`w-3 h-3 ${s <= contact.rating ? "fill-yellow-400 text-yellow-400" : color.textMuted}`} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Detail Panel */}
      {selectedContactData && (
        <div className={`w-96 ${color.card} border-l ${color.border} shrink-0 overflow-y-auto`}>
          <div className="p-6 border-b border-gray-200/20">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-16 h-16 rounded-2xl ${color.accent} flex items-center justify-center text-white text-xl font-bold`}>
                {selectedContactData.avatar}
              </div>
              <div className="flex gap-2">
                <button className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
                  <Edit3 className="w-4 h-4" />
                </button>
                <button className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
                  <Trash2 className="w-4 h-4" />
                </button>
                <button onClick={() => setSelectedContact(null)} className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h2 className="text-xl font-bold">{selectedContactData.name}</h2>
            <p className={`text-sm ${color.textMuted}`}>{selectedContactData.title} at {selectedContactData.company}</p>

            <div className="flex gap-2 mt-4">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedContactData.status)}`}>
                {selectedContactData.status}
              </span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= selectedContactData.rating ? "fill-yellow-400 text-yellow-400" : color.textMuted}`} />
                ))}
              </div>
            </div>

            <div className="flex gap-2 mt-6">
              <button className={`flex-1 py-2.5 rounded-lg text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover} flex items-center justify-center gap-2`}>
                <Mail className="w-4 h-4" />
                Email
              </button>
              <button className={`flex-1 py-2.5 rounded-lg text-sm font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center justify-center gap-2`}>
                <Phone className="w-4 h-4" />
                Call
              </button>
              <button className={`flex-1 py-2.5 rounded-lg text-sm font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center justify-center gap-2`}>
                <Calendar className="w-4 h-4" />
                Meet
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Contact Info */}
            <div>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Contact Information
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Mail className={`w-4 h-4 ${color.textMuted}`} />
                  <span>{selectedContactData.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className={`w-4 h-4 ${color.textMuted}`} />
                  <span>{selectedContactData.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className={`w-4 h-4 ${color.textMuted}`} />
                  <span>{selectedContactData.company}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className={`w-4 h-4 ${color.textMuted}`} />
                  <span>{selectedContactData.location}</span>
                </div>
              </div>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Social Profiles</h3>
              <div className="flex gap-3">
                {selectedContactData.social.linkedin && (
                  <button className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
                    <ExternalLink className="w-5 h-5" />
                  </button>
                )}
                {selectedContactData.social.twitter && (
                  <button className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className={`p-4 rounded-xl border ${color.border} ${color.bg}`}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className={`text-2xl font-bold ${color.accentText}`}>{selectedContactData.deals}</div>
                  <div className={`text-xs ${color.textMuted}`}>Active Deals</div>
                </div>
                <div>
                  <div className={`text-2xl font-bold ${color.success}`}>{selectedContactData.revenue}</div>
                  <div className={`text-xs ${color.textMuted}`}>Total Revenue</div>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {selectedContactData.tags.map((tag) => (
                  <span key={tag} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${color.accent} bg-opacity-10 ${color.accentText}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {[
                  { text: "Email opened: Pricing discussion", time: "2h ago", type: "email" },
                  { text: "Meeting scheduled: Product demo", time: "1d ago", type: "meeting" },
                  { text: "Deal moved to Proposal stage", time: "3d ago", type: "deal" },
                ].map((activity, i) => (
                  <div key={i} className="flex gap-3">
                    <div className={`w-2 h-2 mt-2 rounded-full ${color.accent} shrink-0`} />
                    <div>
                      <p className="text-sm">{activity.text}</p>
                      <p className={`text-xs ${color.textMuted}`}>{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}