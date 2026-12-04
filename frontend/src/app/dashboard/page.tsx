"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  FileText, Upload, AlertTriangle, Calendar, GitCompare, Sparkles, 
  Search, Eye, Trash2, ArrowRight, ShieldAlert, CheckCircle2, Clock
} from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { api, getAuthToken } from "@/lib/api";

export default function DashboardPage() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const docs = await api.getDocuments();
      setDocuments(docs);
    } catch (e) {
      console.warn("Using sample demo dashboard fallback.");
      // Demo fallback documents
      setDocuments([
        {
          id: "demo",
          filename: "employment_agreement.pdf",
          document_type: "Employment Agreement",
          processing_status: "completed",
          page_count: 2,
          jurisdiction: "India",
          created_at: new Date().toISOString()
        },
        {
          id: "demo-revised",
          filename: "employment_agreement_revised.pdf",
          document_type: "Employment Agreement (Revised Offer)",
          processing_status: "completed",
          page_count: 2,
          jurisdiction: "India",
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredDocs = documents.filter(doc =>
    doc.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.document_type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const riskData = [
    { name: "High Financial Risk", value: 2, color: "#EF4444" },
    { name: "Medium Obligation Risk", value: 3, color: "#F59E0B" },
    { name: "Drafting Ambiguity", value: 2, color: "#818CF8" },
    { name: "Standard Provisions", value: 5, color: "#10B981" }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Top Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 glass-card p-6 rounded-2xl border border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            Legal Intelligence Dashboard
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              Active Session
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Overview of uploaded contracts, evidence findings, and upcoming obligations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/compare"
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition"
          >
            <GitCompare className="h-4 w-4 text-indigo-400" />
            <span>Compare Contracts</span>
          </Link>
          <Link
            href="/upload"
            className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition shadow-md shadow-emerald-600/20"
          >
            <Upload className="h-4 w-4" />
            <span>Upload Document</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total Documents</p>
            <h3 className="text-2xl font-bold text-white mt-1">{documents.length}</h3>
            <p className="text-[11px] text-emerald-400 mt-1">100% processed</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <FileText className="h-6 w-6" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">High Risk Flags</p>
            <h3 className="text-2xl font-bold text-amber-400 mt-1">2</h3>
            <p className="text-[11px] text-amber-300 mt-1">Bonus clawback & IP claim</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <AlertTriangle className="h-6 w-6" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Pending Obligations</p>
            <h3 className="text-2xl font-bold text-indigo-400 mt-1">3</h3>
            <p className="text-[11px] text-slate-400 mt-1">Probation & notice period</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Calendar className="h-6 w-6" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Consultation Briefs</p>
            <h3 className="text-2xl font-bold text-purple-400 mt-1">1</h3>
            <p className="text-[11px] text-purple-300 mt-1">Ready for PDF export</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Sparkles className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Analytics & Document Table Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Document History Table (8 Cols) */}
        <div className="lg:col-span-8 glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-emerald-400" />
              Document History
            </h2>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                placeholder="Filter documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-900/90 py-1.5 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 text-slate-400 uppercase tracking-wider bg-slate-900/40">
                <tr>
                  <th className="py-3 px-3">Document Name</th>
                  <th className="py-3 px-3">Type</th>
                  <th className="py-3 px-3">Jurisdiction</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-800/40 transition">
                    <td className="py-3 px-3 font-semibold text-white flex items-center gap-2">
                      <FileText className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{doc.filename}</span>
                    </td>
                    <td className="py-3 px-3">{doc.document_type}</td>
                    <td className="py-3 px-3">
                      <span className="bg-slate-800 px-2 py-0.5 rounded text-[11px] text-slate-300 border border-slate-700">
                        {doc.jurisdiction}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded text-[11px] font-medium border border-emerald-500/20">
                        <CheckCircle2 className="h-3 w-3" /> Ready
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <Link
                        href={`/workspace/${doc.id}`}
                        className="inline-flex items-center gap-1 rounded bg-emerald-600/20 border border-emerald-500/30 px-2.5 py-1 text-xs font-medium text-emerald-300 hover:bg-emerald-600 hover:text-white transition"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Open Workspace</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recharts Risk Analytics (4 Cols) */}
        <div className="lg:col-span-4 glass-card p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-400" />
              Risk Breakdown
            </h2>
            <p className="text-xs text-slate-400 mt-1">Severity distribution across active agreements.</p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={riskData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={4}>
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderColor: "#334155", borderRadius: "8px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {riskData.map((item) => (
              <div key={item.name} className="flex justify-between items-center text-slate-300">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
