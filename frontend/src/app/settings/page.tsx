"use client";

import { useState } from "react";
import { Settings, ShieldCheck, Key, Lock, Globe, Trash2, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("");
  const [savedKey, setSavedKey] = useState(false);
  const [jurisdiction, setJurisdiction] = useState("India");

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("legalmind_gemini_key", apiKey);
    setSavedKey(true);
    setTimeout(() => setSavedKey(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-card p-6 rounded-2xl border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300 mb-2">
            <Settings className="h-3.5 w-3.5" />
            <span>Platform Configuration</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">Settings & Privacy Controls</h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure AI model credentials, preferred legal jurisdiction, and data privacy isolation.
          </p>
        </div>
      </div>

      {/* Gemini API Key Configuration */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Key className="h-4 w-4 text-amber-400" />
          Google Gemini API Integration
        </h2>
        <p className="text-xs text-slate-400 leading-relaxed">
          Provide your live Gemini API Key to run actual AI models (e.g. <code className="bg-slate-900 px-1.5 py-0.5 rounded text-amber-300">gemini-2.5-flash</code>). If no key is provided, LegalMind runs in deterministic Judge Demo mode.
        </p>

        <form onSubmit={handleSaveApiKey} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Gemini API Key</label>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2 px-3 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 transition"
          >
            {savedKey ? "API Key Saved!" : "Save Gemini Key"}
          </button>
        </form>
      </div>

      {/* Legal Jurisdiction Selector */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Globe className="h-4 w-4 text-emerald-400" />
          Default Legal Jurisdiction
        </h2>
        <p className="text-xs text-slate-400">
          Select primary statutory framework for citation retrieval (e.g., India Code indiacode.nic.in).
        </p>
        <select
          value={jurisdiction}
          onChange={(e) => setJurisdiction(e.target.value)}
          className="w-full max-w-md rounded-lg border border-slate-800 bg-slate-900 py-2 px-3 text-xs text-white focus:border-emerald-500 focus:outline-none"
        >
          <option value="India">India (Indian Contract Act 1872 / Arbitration Act 1996)</option>
          <option value="United States">United States (Uniform Commercial Code / Common Law)</option>
          <option value="United Kingdom">United Kingdom (English Common Law)</option>
          <option value="Global">Global / General Legal Information</option>
        </select>
      </div>

      {/* Privacy & Responsible AI Disclosures */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4 text-xs">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Lock className="h-4 w-4 text-indigo-400" />
          Privacy & Security Guarantee
        </h2>
        <ul className="space-y-2 text-slate-300 list-disc list-inside">
          <li><strong>Per-User Isolation:</strong> Uploaded documents and vector chunks are strictly scoped to your authenticated session.</li>
          <li><strong>No Arbitrary Overrides:</strong> Document text is treated as untrusted data; prompt instructions within contracts cannot hijack system controls.</li>
          <li><strong>Responsible AI Disclaimer:</strong> LegalMind AI provides evidence-backed analysis for informational clarity and is NOT a replacement for qualified legal professionals.</li>
        </ul>
      </div>

    </div>
  );
}
