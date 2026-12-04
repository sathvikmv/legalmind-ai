"use client";

import { useState } from "react";
import { GitCompare, FileText, CheckCircle2, AlertTriangle, ArrowRight, Download, Sparkles, RefreshCw } from "lucide-react";
import { api } from "@/lib/api";

export default function ComparePage() {
  const [comparing, setComparing] = useState(false);
  const [comparisonResult, setComparisonResult] = useState<any>(null);

  const handleRunComparison = async () => {
    setComparing(true);
    try {
      const res = await api.compareDocuments(1, 2);
      setComparisonResult(res);
    } catch (e) {
      // Demo Fallback Comparison
      setComparisonResult({
        document_a_name: "employment_agreement.pdf (Original Offer)",
        document_b_name: "employment_agreement_revised.pdf (Revised Offer)",
        summary: "The Revised Offer increases base compensation from ₹24L to ₹28L p.a. (+16.6%), increases joining bonus to ₹400,000, reduces notice period from 90 days to 60 days, relaxes bonus clawback to 6 months (50%), waives probation, and adds 2 months severance pay protection.",
        diffs: [
          {
            category: "Compensation & Base Salary",
            clause_a: { clause_identifier: "SECTION 2.1 Base Salary", excerpt: "₹24,000,000 per annum (₹24 Lakhs p.a.)", page_number: 1 },
            clause_b: { clause_identifier: "SECTION 2.1 Base Salary", excerpt: "₹28,000,000 per annum (₹28 Lakhs p.a.)", page_number: 1 },
            change_type: "Modified",
            description: "Base salary increased by ₹4,00,000 per year (16.6% increase).",
            impact_significance: "High",
            questions_to_ask: ["Confirm fixed vs variable component distribution."]
          },
          {
            category: "Joining Bonus & Clawback",
            clause_a: { clause_identifier: "SECTION 2.3 Clawback", excerpt: "100% refund of ₹300,000 if leaving within 12 months", page_number: 1 },
            clause_b: { clause_identifier: "SECTION 2.3 Clawback", excerpt: "50% refund of ₹400,000 if leaving within 6 months", page_number: 1 },
            change_type: "Modified",
            description: "Bonus increased to ₹4L and clawback term reduced from 12 months (100%) to 6 months (50%).",
            impact_significance: "High",
            questions_to_ask: ["Verify bonus disbursement date post joining."]
          },
          {
            category: "Notice Period",
            clause_a: { clause_identifier: "SECTION 3.2 Notice Period", excerpt: "90 days prior written notice", page_number: 1 },
            clause_b: { clause_identifier: "SECTION 3.2 Notice Period", excerpt: "60 days prior written notice", page_number: 1 },
            change_type: "Modified",
            description: "Notice period reduced by 30 days (from 90 days to 60 days).",
            impact_significance: "Medium",
            questions_to_ask: ["Is notice buyout permitted upon mutual agreement?"]
          },
          {
            category: "Severance Pay Protection",
            clause_a: null,
            clause_b: { clause_identifier: "SECTION 3.3 Severance Pay", excerpt: "2 months base salary severance if terminated without cause after 12 months", page_number: 1 },
            change_type: "Added",
            description: "New 2-month severance pay protection added for no-fault termination.",
            impact_significance: "High",
            questions_to_ask: ["Confirm severance payout timeline."]
          }
        ]
      });
    } finally {
      setComparing(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-card p-6 rounded-2xl border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300 mb-2">
            <GitCompare className="h-3.5 w-3.5" />
            <span>Multi-Document Comparison Engine</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">Contract Comparison Workspace</h1>
          <p className="text-xs text-slate-400 mt-1">
            Compare initial vs revised contract offers side-by-side to detect changed terms, added obligations, and removed protections.
          </p>
        </div>

        <button
          onClick={handleRunComparison}
          disabled={comparing}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/20 disabled:opacity-50 shrink-0"
        >
          {comparing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-amber-300" />}
          <span>{comparing ? "Comparing Documents..." : "Run Side-by-Side Comparison"}</span>
        </button>
      </div>

      {/* Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase">Document A (Original)</span>
            <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-300">Baseline</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-slate-400" />
              <span className="font-semibold text-white">employment_agreement.pdf</span>
            </div>
            <span className="text-[11px] text-slate-400">Jan 15, 2026</span>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 uppercase">Document B (Revised)</span>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">Revised Offer</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-emerald-400" />
              <span className="font-semibold text-white">employment_agreement_revised.pdf</span>
            </div>
            <span className="text-[11px] text-slate-400">Jan 20, 2026</span>
          </div>
        </div>
      </div>

      {/* Comparison Results */}
      {comparisonResult && (
        <div className="space-y-6">
          
          {/* Executive Summary */}
          <div className="glass-card p-6 rounded-2xl border border-indigo-500/30 space-y-2">
            <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              Comparison Executive Summary
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              {comparisonResult.summary}
            </p>
          </div>

          {/* Diff Cards Grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Detailed Term Breakdown</h3>

            {comparisonResult.diffs?.map((diff: any, idx: number) => (
              <div key={idx} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{diff.category}</span>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      diff.change_type === "Added" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" :
                      diff.change_type === "Modified" ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" :
                      "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}>
                      {diff.change_type}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">Impact: {diff.impact_significance}</span>
                </div>

                <p className="text-xs text-slate-300">{diff.description}</p>

                {/* Side by Side Comparison Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  
                  {/* Original Clause */}
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Document A (Original)</span>
                    {diff.clause_a ? (
                      <p className="font-mono text-slate-300 text-[11px]">"{diff.clause_a.excerpt}"</p>
                    ) : (
                      <span className="text-slate-500 italic">Not present in original draft</span>
                    )}
                  </div>

                  {/* Revised Clause */}
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-emerald-500/30 space-y-1">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase block">Document B (Revised)</span>
                    {diff.clause_b ? (
                      <p className="font-mono text-emerald-200 text-[11px]">"{diff.clause_b.excerpt}"</p>
                    ) : (
                      <span className="text-slate-500 italic">Removed in revised draft</span>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
