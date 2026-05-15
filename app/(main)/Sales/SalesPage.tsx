"use client";

import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import {
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Phone,
  Mail,
  MessageSquare,
  Calendar,
  CheckCircle2,
  X,
  Tag,
  Clock,
  Paperclip,
  Send,
  FileText,
} from "lucide-react";

export default function SalesPage() {
  const { color } = useTheme();
  const [selectedDeal, setSelectedDeal] = useState<number | null>(null);

  const stages = [
    { id: "prospecting", name: "Prospecting", color: color.stageProspecting, count: 12 },
    { id: "qualification", name: "Qualification", color: color.stageQualification, count: 8 },
    { id: "proposal", name: "Proposal", color: color.stageProposal, count: 6 },
    { id: "negotiation", name: "Negotiation", color: color.stageNegotiation, count: 4 },
    { id: "closed-won", name: "Closed Won", color: color.stageClosedWon, count: 7 },
    { id: "closed-lost", name: "Closed Lost", color: color.stageClosedLost, count: 3 },
  ];

  const deals = [
    { id: 1, company: "Acme Corp", contact: "John Smith", value: 45000, stage: "negotiation", priority: "high", lastContact: "2h ago", avatar: "AC" },
    { id: 2, company: "TechFlow Inc", contact: "Sarah Chen", value: 28500, stage: "proposal", priority: "high", lastContact: "5h ago", avatar: "TI" },
    { id: 3, company: "CloudNine", contact: "Mike Ross", value: 62000, stage: "closed-won", priority: "medium", lastContact: "1d ago", avatar: "CN" },
    { id: 4, company: "DataPulse", contact: "Emily Wang", value: 18000, stage: "qualification", priority: "low", lastContact: "1d ago", avatar: "DP" },
    { id: 5, company: "NexGen Labs", contact: "David Kim", value: 35000, stage: "prospecting", priority: "medium", lastContact: "2d ago", avatar: "NL" },
    { id: 6, company: "Swift Systems", contact: "Lisa Park", value: 52000, stage: "negotiation", priority: "high", lastContact: "3h ago", avatar: "SS" },
    { id: 7, company: "Bright AI", contact: "Tom Harris", value: 15000, stage: "proposal", priority: "low", lastContact: "6h ago", avatar: "BA" },
    { id: 8, company: "Core Dynamics", contact: "Anna Lee", value: 78000, stage: "closed-won", priority: "high", lastContact: "2d ago", avatar: "CD" },
  ];

  const dealDetails = selectedDeal !== null ? deals.find((d) => d.id === selectedDeal) : null;

  const getPriorityColor = (p: string) => {
    switch (p) {
      case "high": return `${color.priorityHighBg} ${color.priorityHigh}`;
      case "medium": return `${color.priorityMediumBg} ${color.priorityMedium}`;
      default: return `${color.priorityLowBg} ${color.priorityLow}`;
    }
  };

  return (
    <div className="p-6 h-full flex">
      {/* Board View */}
      <div className="flex-1 flex gap-4 overflow-x-auto pb-2">
        {stages.map((stage) => (
          <div key={stage.id} className="flex-shrink-0 w-80 flex flex-col">
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${stage.color}`} />
                <span className="text-sm font-semibold">{stage.name}</span>
                <span className={`text-xs ${color.textMuted} bg-gray-500/10 px-2 py-0.5 rounded-full`}>{stage.count}</span>
              </div>
              <button className={`p-1 rounded ${color.btnGhost} ${color.btnGhostHover}`}>
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className={`flex-1 rounded-xl border ${color.border} ${color.card} p-3 space-y-3 overflow-y-auto`}>
              {deals
                .filter((d) => d.stage === stage.id)
                .map((deal) => (
                  <div
                    key={deal.id}
                    onClick={() => setSelectedDeal(deal.id)}
                    className={`p-4 rounded-xl border ${color.border} ${color.bg} ${color.cardHover} cursor-pointer transition-all hover:shadow-md group`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-8 h-8 rounded-lg ${color.accent} bg-opacity-10 flex items-center justify-center text-xs font-bold ${color.accentText}`}>
                        {deal.avatar}
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(deal.priority)}`}>
                        {deal.priority}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold mb-1">{deal.company}</h3>
                    <p className={`text-xs ${color.textMuted} mb-3`}>{deal.contact}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold">${deal.value.toLocaleString()}</span>
                      <span className={`text-xs ${color.textMuted} flex items-center gap-1`}>
                        <Clock className="w-3 h-3" />
                        {deal.lastContact}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Deal Detail Sidebar */}
      {dealDetails && (
        <div className={`w-96 ${color.card} border-l ${color.border} flex-shrink-0 overflow-y-auto`}>
          <div className="p-6 border-b border-gray-200/20">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${color.accent} bg-opacity-10 flex items-center justify-center text-lg font-bold ${color.accentText}`}>
                {dealDetails.avatar}
              </div>
              <button onClick={() => setSelectedDeal(null)} className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-xl font-bold mb-1">{dealDetails.company}</h2>
            <p className={`text-sm ${color.textMuted} mb-4`}>{dealDetails.contact}</p>
            <div className="flex items-center gap-2 mb-4">
              <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(dealDetails.priority)}`}>
                {dealDetails.priority} priority
              </span>
              <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${color.infoBg} ${color.info} border border-blue-500/20`}>
                {dealDetails.stage}
              </span>
            </div>
            <div className="text-3xl font-bold mb-6">${dealDetails.value.toLocaleString()}</div>
            <div className="flex gap-2">
              <button className={`flex-1 py-2.5 rounded-lg text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover} flex items-center justify-center gap-2`}>
                <Phone className="w-4 h-4" />
                Call
              </button>
              <button className={`flex-1 py-2.5 rounded-lg text-sm font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center justify-center gap-2`}>
                <Mail className="w-4 h-4" />
                Email
              </button>
              <button className={`flex-1 py-2.5 rounded-lg text-sm font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center justify-center gap-2`}>
                <Calendar className="w-4 h-4" />
                Meet
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Deal Info
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className={color.textMuted}>Source</span>
                  <span>Website Lead</span>
                </div>
                <div className="flex justify-between">
                  <span className={color.textMuted}>Expected Close</span>
                  <span>Jun 15, 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className={color.textMuted}>Probability</span>
                  <span>75%</span>
                </div>
                <div className="flex justify-between">
                  <span className={color.textMuted}>Assigned To</span>
                  <span>You</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Activity
              </h3>
              <div className="space-y-3">
                {[
                  { text: "Discovery call completed", time: "2h ago" },
                  { text: "Proposal sent", time: "1d ago" },
                  { text: "Budget confirmed: $50K", time: "2d ago" },
                ].map((activity, i) => (
                  <div key={i} className="flex gap-3">
                    <div className={`w-2 h-2 mt-2 rounded-full ${color.accent} flex-shrink-0`} />
                    <div>
                      <p className="text-sm">{activity.text}</p>
                      <p className={`text-xs ${color.textMuted}`}>{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Paperclip className="w-4 h-4" />
                Documents
              </h3>
              <div className={`p-3 rounded-lg border ${color.border} ${color.bg} flex items-center gap-3`}>
                <FileText className={`w-5 h-5 ${color.textMuted}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium">Proposal_v2.pdf</p>
                  <p className={`text-xs ${color.textMuted}`}>2.4 MB · Uploaded 1d ago</p>
                </div>
              </div>
            </div>

            <div className={`p-3 rounded-xl border ${color.border} ${color.bg}`}>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add a note..."
                  className={`flex-1 bg-transparent text-sm focus:outline-none ${color.text} ${color.placeholder}`}
                />
                <button className={`p-2 rounded-lg ${color.accent} text-white`}>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}