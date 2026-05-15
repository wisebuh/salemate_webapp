"use client";

import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import {
  Search,
  Upload,
  Filter,
  Grid3X3,
  List,
  MoreHorizontal,
  FileText,
  FileSpreadsheet,
  FileImage,
  FileCode,
  Download,
  Trash2,
  Share2,
  Folder,
  FolderOpen,
  ChevronRight,
  Plus,
  Clock,
  CheckCircle2,
  X,
  Star,
  HardDrive,
} from "lucide-react";

export default function DocumentsPage() {
  const { color } = useTheme();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedFolder, setSelectedFolder] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDoc, setSelectedDoc] = useState<number | null>(null);

  const folders = [
    { id: "all", name: "All Documents", count: 24, icon: <HardDrive className="w-5 h-5" /> },
    { id: "proposals", name: "Proposals", count: 8, icon: <FileText className="w-5 h-5" /> },
    { id: "contracts", name: "Contracts", count: 5, icon: <FileSpreadsheet className="w-5 h-5" /> },
    { id: "presentations", name: "Presentations", count: 6, icon: <FileImage className="w-5 h-5" /> },
    { id: "templates", name: "Templates", count: 3, icon: <FileCode className="w-5 h-5" /> },
    { id: "shared", name: "Shared with Me", count: 2, icon: <Share2 className="w-5 h-5" /> },
    { id: "starred", name: "Starred", count: 4, icon: <Star className="w-5 h-5" /> },
  ];

  const documents = [
    {
      id: 1,
      name: "Q2_Sales_Proposal_AcmeCorp.pdf",
      type: "pdf",
      size: "2.4 MB",
      folder: "proposals",
      created: "May 4, 2026",
      modified: "2h ago",
      author: "You",
      starred: true,
      shared: true,
      status: "final",
    },
    {
      id: 2,
      name: "Enterprise_Contract_Template.docx",
      type: "doc",
      size: "856 KB",
      folder: "templates",
      created: "Apr 28, 2026",
      modified: "1d ago",
      author: "You",
      starred: false,
      shared: false,
      status: "draft",
    },
    {
      id: 3,
      name: "Product_Demo_Slides.pptx",
      type: "ppt",
      size: "12.8 MB",
      folder: "presentations",
      created: "May 1, 2026",
      modified: "3d ago",
      author: "Sarah Chen",
      starred: true,
      shared: true,
      status: "final",
    },
    {
      id: 4,
      name: "TechFlow_Q3_Forecast.xlsx",
      type: "sheet",
      size: "1.2 MB",
      folder: "proposals",
      created: "May 3, 2026",
      modified: "5h ago",
      author: "You",
      starred: false,
      shared: true,
      status: "review",
    },
    {
      id: 5,
      name: "CloudNine_SOW_Final.pdf",
      type: "pdf",
      size: "3.1 MB",
      folder: "contracts",
      created: "Apr 30, 2026",
      modified: "2d ago",
      author: "Marcus Johnson",
      starred: true,
      shared: false,
      status: "final",
    },
    {
      id: 6,
      name: "Integration_Guide_v2.md",
      type: "code",
      size: "45 KB",
      folder: "templates",
      created: "Apr 25, 2026",
      modified: "1w ago",
      author: "You",
      starred: false,
      shared: false,
      status: "draft",
    },
    {
      id: 7,
      name: "NexGen_Pricing_Strategy.pdf",
      type: "pdf",
      size: "1.8 MB",
      folder: "proposals",
      created: "May 2, 2026",
      modified: "1d ago",
      author: "Elena Rodriguez",
      starred: false,
      shared: true,
      status: "review",
    },
    {
      id: 8,
      name: "Q1_Team_Performance_Review.pptx",
      type: "ppt",
      size: "8.5 MB",
      folder: "presentations",
      created: "Apr 15, 2026",
      modified: "2w ago",
      author: "You",
      starred: true,
      shared: false,
      status: "final",
    },
  ];

  const filteredDocs = documents.filter(
    (d) =>
      (selectedFolder === "all" || selectedFolder === "starred" ? true : d.folder === selectedFolder) &&
      (selectedFolder === "starred" ? d.starred : true) &&
      d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getFileIcon = (type: string) => {
    switch (type) {
      case "pdf": return <FileText className={`w-8 h-8 ${color.danger}`} />;
      case "doc": return <FileText className={`w-8 h-8 ${color.chartPrimary}`} />;
      case "ppt": return <FileImage className={`w-8 h-8 ${color.warning}`} />;
      case "sheet": return <FileSpreadsheet className={`w-8 h-8 ${color.success}`} />;
      case "code": return <FileCode className={`w-8 h-8 ${color.info}`} />;
      default: return <FileText className={`w-8 h-8 ${color.textMuted}`} />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "final": return `${color.successBg} ${color.success}`;
      case "review": return `${color.warningBg} ${color.warning}`;
      default: return `${color.infoBg} ${color.info}`;
    }
  };

  const selectedDocData = selectedDoc !== null ? documents.find((d) => d.id === selectedDoc) : null;

  return (
    <div className="p-6 h-full flex gap-6">
      {/* Sidebar Folders */}
      <div className={`w-64 flex-shrink-0 flex flex-col gap-1 ${selectedDoc ? "hidden lg:flex" : "flex"}`}>
        <div className="mb-4">
          <h1 className="text-xl font-bold">Documents</h1>
          <p className={`text-sm ${color.textMuted}`}>{documents.length} files</p>
        </div>

        <button className={`mb-4 px-4 py-3 rounded-xl text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover} flex items-center justify-center gap-2`}>
          <Upload className="w-4 h-4" />
          Upload File
        </button>

        {folders.map((folder) => (
          <button
            key={folder.id}
            onClick={() => setSelectedFolder(folder.id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              selectedFolder === folder.id
                ? `${color.accent} bg-opacity-10 ${color.navTextActive}`
                : `${color.navText} ${color.navTextHover}`
            }`}
          >
            {folder.icon}
            <span className="flex-1 text-left">{folder.name}</span>
            <span className={`text-xs ${color.textMuted}`}>{folder.count}</span>
          </button>
        ))}

        {/* Storage Usage */}
        <div className={`mt-auto p-4 rounded-xl border ${color.border} ${color.card}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Storage</span>
            <span className={`text-xs ${color.textMuted}`}>75%</span>
          </div>
          <div className={`h-2 rounded-full ${color.card} overflow-hidden`}>
            <div className={`h-full ${color.accent} rounded-full`} style={{ width: "75%" }} />
          </div>
          <p className={`text-xs ${color.textMuted} mt-2`}>7.5 GB of 10 GB used</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-4">
          <div className="relative flex-1 max-w-md">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color.textMuted}`} />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border ${color.border} ${color.inputBg} ${color.text} focus:outline-none focus:ring-2 ${color.inputFocus} ${color.placeholder}`}
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg ${viewMode === "grid" ? color.btnPrimary : `${color.btnGhost} ${color.btnGhostHover}`}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg ${viewMode === "list" ? color.btnPrimary : `${color.btnGhost} ${color.btnGhostHover}`}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Documents Grid */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 overflow-y-auto">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                onClick={() => setSelectedDoc(doc.id)}
                className={`p-4 rounded-2xl border ${color.border} ${color.bg} ${color.cardHover} cursor-pointer transition-all hover:shadow-lg group`}
              >
                <div className="flex items-start justify-between mb-4">
                  {getFileIcon(doc.type)}
                  <div className="flex gap-1">
                    {doc.starred && <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />}
                    <button className={`p-1 rounded opacity-0 group-hover:opacity-100 ${color.btnGhost} ${color.btnGhostHover}`}>
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <h3 className="text-sm font-medium mb-1 truncate">{doc.name}</h3>
                <div className={`flex items-center gap-2 text-xs ${color.textMuted}`}>
                  <span>{doc.size}</span>
                  <span>·</span>
                  <span>{doc.modified}</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(doc.status)}`}>
                    {doc.status}
                  </span>
                  <span className={`text-xs ${color.textMuted}`}>{doc.author}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={`rounded-2xl border ${color.border} ${color.card} overflow-hidden`}>
            <table className="w-full">
              <thead>
                <tr className={`border-b ${color.border} ${color.tableHeader} text-xs uppercase tracking-wider`}>
                  <th className="text-left px-6 py-4 font-medium">Name</th>
                  <th className="text-left px-6 py-4 font-medium">Type</th>
                  <th className="text-left px-6 py-4 font-medium">Size</th>
                  <th className="text-left px-6 py-4 font-medium">Modified</th>
                  <th className="text-left px-6 py-4 font-medium">Status</th>
                  <th className="text-left px-6 py-4 font-medium">Author</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} onClick={() => setSelectedDoc(doc.id)} className={`border-b ${color.border} ${color.tableRowHover} transition-colors cursor-pointer`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {getFileIcon(doc.type)}
                        <div>
                          <span className="text-sm font-medium block">{doc.name}</span>
                          {doc.starred && <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 inline" />}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm uppercase">{doc.type}</td>
                    <td className="px-6 py-4 text-sm">{doc.size}</td>
                    <td className={`px-6 py-4 text-sm ${color.textMuted}`}>{doc.modified}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(doc.status)}`}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">{doc.author}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Document Preview Panel */}
      {selectedDocData && (
        <div className={`w-80 ${color.card} border-l ${color.border} flex-shrink-0 overflow-y-auto`}>
          <div className="p-6 border-b border-gray-200/20">
            <div className="flex items-start justify-between mb-4">
              <div className="scale-150 origin-top-left">{getFileIcon(selectedDocData.type)}</div>
              <button onClick={() => setSelectedDoc(null)} className={`p-2 rounded-lg ${color.btnGhost} ${color.btnGhostHover}`}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-lg font-bold break-all">{selectedDocData.name}</h2>
            <div className={`flex items-center gap-2 mt-2 text-sm ${color.textMuted}`}>
              <span>{selectedDocData.size}</span>
              <span>·</span>
              <span>{selectedDocData.type.toUpperCase()}</span>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="flex gap-2">
              <button className={`flex-1 py-2.5 rounded-lg text-sm font-medium ${color.btnPrimary} ${color.btnPrimaryHover} flex items-center justify-center gap-2`}>
                <Download className="w-4 h-4" />
                Download
              </button>
              <button className={`flex-1 py-2.5 rounded-lg text-sm font-medium ${color.btnGhost} ${color.btnGhostHover} flex items-center justify-center gap-2`}>
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">File Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className={color.textMuted}>Created</span>
                  <span>{selectedDocData.created}</span>
                </div>
                <div className="flex justify-between">
                  <span className={color.textMuted}>Modified</span>
                  <span>{selectedDocData.modified}</span>
                </div>
                <div className="flex justify-between">
                  <span className={color.textMuted}>Author</span>
                  <span>{selectedDocData.author}</span>
                </div>
                <div className="flex justify-between">
                  <span className={color.textMuted}>Folder</span>
                  <span className="capitalize">{selectedDocData.folder}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">Status</h3>
              <span className={`px-3 py-1.5 rounded-lg text-xs font-medium ${getStatusBadge(selectedDocData.status)}`}>
                {selectedDocData.status === "final" && <CheckCircle2 className="w-3 h-3 inline mr-1" />}
                {selectedDocData.status}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {selectedDocData.shared && (
                  <span className={`px-2 py-1 rounded-md text-xs ${color.infoBg} ${color.info}`}>Shared</span>
                )}
                {selectedDocData.starred && (
                  <span className={`px-2 py-1 rounded-md text-xs ${color.warningBg} ${color.warning}`}>Starred</span>
                )}
              </div>
            </div>

            <div className={`p-3 rounded-xl border ${color.border} ${color.bg}`}>
              <button className={`w-full py-2 text-sm ${color.danger} flex items-center justify-center gap-2`}>
                <Trash2 className="w-4 h-4" />
                Move to Trash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}