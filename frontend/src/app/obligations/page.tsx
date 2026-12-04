"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, Clock, AlertCircle, Filter, FileText, User } from "lucide-react";
import { api } from "@/lib/api";

export default function ObligationsPage() {
  const [obligations, setObligations] = useState<any[]>([
    {
      id: 201,
      description: "Serve 6-month probation period starting Jan 15, 2026",
      responsible_party: "Alex Vance (Employee)",
      due_date: "July 15, 2026",
      trigger_condition: "6 months from Effective Date",
      status: "pending",
      clause_identifier: "SECTION 3.1 Probation Period",
      page_number: 1
    },
    {
      id: 202,
      description: "Maintain 12-month tenure to avoid ₹300,000 joining bonus clawback",
      responsible_party: "Alex Vance (Employee)",
      due_date: "January 15, 2027",
      trigger_condition: "12 months from Effective Date",
      status: "pending",
      clause_identifier: "SECTION 2.3 Clawback Obligation",
      page_number: 1
    },
    {
      id: 203,
      description: "Provide 90 days written notice prior to resignation (post-confirmation)",
      responsible_party: "Alex Vance (Employee)",
      due_date: "Triggered upon resignation notice",
      trigger_condition: "Resignation Event",
      status: "pending",
      clause_identifier: "SECTION 3.2 Notice Period",
      page_number: 1
    }
  ]);

  const toggleStatus = async (id: number) => {
    setObligations((prev) =>
      prev.map((ob) =>
        ob.id === id ? { ...ob, status: ob.status === "completed" ? "pending" : "completed" } : ob
      )
    );
    try {
      await api.updateObligation(id, obligations.find(o => o.id === id)?.status === "completed" ? "pending" : "completed");
    } catch (e) {
      // Ignore fallback
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-card p-6 rounded-2xl border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300 mb-2">
            <Calendar className="h-3.5 w-3.5" />
            <span>Contractual Deadlines & Timelines</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">Obligations & Deadline Tracker</h1>
          <p className="text-xs text-slate-400 mt-1">
            Track contractual notice periods, probation milestones, clawback dates, and payment schedules.
          </p>
        </div>
      </div>

      {/* Timeline List */}
      <div className="space-y-4">
        {obligations.map((ob) => (
          <div
            key={ob.id}
            className={`glass-card p-5 rounded-2xl border transition ${
              ob.status === "completed"
                ? "border-emerald-500/30 bg-emerald-500/5 opacity-80"
                : "border-slate-800 hover:border-slate-700"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${ob.status === "completed" ? "bg-emerald-400" : "bg-amber-400 animate-pulse"}`} />
                  <h3 className="text-sm font-bold text-white">{ob.description}</h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-slate-500" /> {ob.responsible_party}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-amber-300 font-medium">
                    <Clock className="h-3.5 w-3.5" /> Due: {ob.due_date}
                  </span>
                  <span>•</span>
                  <span className="font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded text-[11px] border border-slate-800">
                    {ob.clause_identifier} (Page {ob.page_number})
                  </span>
                </div>
              </div>

              <button
                onClick={() => toggleStatus(ob.id)}
                className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold transition flex items-center gap-1.5 ${
                  ob.status === "completed"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30"
                    : "bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{ob.status === "completed" ? "Completed" : "Mark Completed"}</span>
              </button>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
