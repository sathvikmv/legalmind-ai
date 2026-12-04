"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Scale, FileText, ArrowRight, ShieldCheck, Sparkles, CheckCircle2, 
  GitCompare, HelpCircle, FileSearch, Lock, AlertTriangle, Eye, Clock, Download
} from "lucide-react";
import { setAuthToken } from "@/lib/api";

export default function LandingPage() {
  const router = useRouter();

  const handleStartDemo = () => {
    setAuthToken("demo_token_judge");
    router.push("/workspace/demo");
  };

  return (
    <div className="relative overflow-hidden">
      
      {/* Background Glow Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-emerald-500/10 via-teal-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 text-center">
        

        {/* Main Headline */}
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.15]">
          Legal documents shouldn't require a <span className="gradient-text">law degree</span> to understand.
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
          Turn complex agreements into clear explanations, evidence-backed insights, important obligations, and practical next steps — powered by AI.
        </p>

        {/* Hero CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/upload"
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500 shadow-xl shadow-emerald-600/25 hover:shadow-emerald-500/30 hover:-translate-y-0.5"
          >
            <FileText className="h-4 w-4" />
            <span>Analyze a Document</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            onClick={handleStartDemo}
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white backdrop-blur-md shadow-lg"
          >
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span>Explore Judge Demo (1-Click)</span>
          </button>
        </div>

        {/* Guarantee Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-slate-400 font-medium">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Evidence-Grounded Citations
          </span>
          <span className="flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-teal-400" /> Privacy-First Architecture
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-indigo-400" /> Responsible AI Disclaimers
          </span>
        </div>
      </section>

      {/* Interactive Product Preview Mockup */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <div className="relative rounded-2xl border border-slate-800 bg-[#111827]/90 p-4 sm:p-6 shadow-2xl backdrop-blur-xl">
          
          {/* Mock Window Controls */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-amber-500/80" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs font-mono text-slate-400">LegalMind Intelligence Workspace — Fictional Employment Agreement</span>
            </div>
            <span className="text-xs text-emerald-400 font-medium bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              Analysis Ready • 4 Flags Found
            </span>
          </div>

          {/* Preview Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Panel: Document Summary */}
            <div className="lg:col-span-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Document Overview</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Type</span>
                  <span className="font-semibold text-white">Employment Agreement</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Parties</span>
                  <span className="font-medium text-slate-200">Nexus Tech & Alex Vance</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Base Compensation</span>
                  <span className="font-semibold text-emerald-400">₹24,00,000 p.a.</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-slate-400">Notice Period</span>
                  <span className="font-medium text-amber-300">90 Days</span>
                </div>
              </div>
            </div>

            {/* Right Panel: Flagged Concerns */}
            <div className="lg:col-span-8 space-y-3">
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 flex gap-3.5 items-start">
                <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-white">High Financial Exposure: 100% Joining Bonus Clawback</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded">High Impact</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    If you voluntarily resign within 12 months, you must refund 100% of the ₹300,000 bonus within 30 days without pro-rata reduction.
                  </p>
                  <div className="mt-2 text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                    <span>Citation:</span>
                    <span className="text-slate-200 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">Page 1, Section 2.3</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/5 p-4 flex gap-3.5 items-start">
                <FileSearch className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-white">Broad Off-Hours IP Assignment</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/20 px-2 py-0.5 rounded">Drafting Concern</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Claims sole company ownership of innovations built even on personal equipment or during off-hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Explanation */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/60">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">How LegalMind AI Works</h2>
          <p className="text-sm text-slate-400 mt-2">Three intuitive steps from raw document to confident legal clarity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-6 rounded-2xl text-center relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-white">1. Upload Agreement</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Upload any PDF, DOCX, or TXT legal document. Secure, isolated text extraction preserves exact page locations.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl text-center relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 mb-4">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-white">2. Understand & Identify</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              LegalMind parses clauses into plain English, highlights hidden financial risks, non-competes, and missing provisions.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl text-center relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-4">
              <Download className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-white">3. Prepare & Action</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Explore "What-If" scenarios, compare revised offer drafts, and export a lawyer consultation brief with specific questions.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/60">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">5 Layers of Legal Intelligence</h2>
          <p className="text-sm text-slate-400 mt-2">Built for employees, tenants, freelancers, and small business owners.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="glass-card glass-card-hover p-6 rounded-2xl">
            <FileText className="h-7 w-7 text-emerald-400 mb-3" />
            <h3 className="text-base font-semibold text-white">1. Clause Explainer</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Translates complex legalese into 3 distinct levels: Original Exact Text, Plain English, and Practical Implications.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-2xl">
            <AlertTriangle className="h-7 w-7 text-amber-400 mb-3" />
            <h3 className="text-base font-semibold text-white">2. Risk & Obligation Engine</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Flags penalties, notice periods, uncapped liability, non-compete clauses, and drafting ambiguities with impact ratings.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-2xl">
            <HelpCircle className="h-7 w-7 text-teal-400 mb-3" />
            <h3 className="text-base font-semibold text-white">3. What-If Scenario Explorer</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Test hypothetical situations like "What if I resign after 6 months?" against exact contract provisions.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-2xl">
            <GitCompare className="h-7 w-7 text-indigo-400 mb-3" />
            <h3 className="text-base font-semibold text-white">4. Multi-Document Comparison</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Compare initial vs revised contract offers side-by-side. Highlights added obligations, removed rights, and term changes.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-2xl">
            <Scale className="h-7 w-7 text-purple-400 mb-3" />
            <h3 className="text-base font-semibold text-white">5. Legal Preparation Copilot</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Generate structured lawyer consultation briefs, clarification questions, and missing attachment checklists.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-2xl">
            <ShieldCheck className="h-7 w-7 text-blue-400 mb-3" />
            <h3 className="text-base font-semibold text-white">Evidence-Grounded RAG Chat</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Ask any question about your document and receive verifiable answers backed by clickable page and clause citations.
            </p>
          </div>
        </div>
      </section>

      {/* Responsible AI & Privacy Disclosure */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/60">
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/70 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              Responsible AI & Privacy Protection
            </h3>
            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              LegalMind AI assists in decoding document language and identifying potential concerns. It provides informational analysis and is NOT a substitute for qualified legal representation. Every AI insight is grounded in source text.
            </p>
          </div>
          <button
            onClick={handleStartDemo}
            className="shrink-0 rounded-xl bg-slate-800 border border-slate-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-700 transition"
          >
            Launch Judge Demo
          </button>
        </div>
      </section>

    </div>
  );
}
