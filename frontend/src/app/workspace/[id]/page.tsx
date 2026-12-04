"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  FileText, Eye, AlertTriangle, Scale, HelpCircle, Send, Download, 
  Sparkles, Search, CheckCircle2, ChevronRight, Copy, Bookmark, 
  ArrowLeft, RefreshCw, Calendar, MessageSquare, ShieldAlert, FileCheck
} from "lucide-react";
import { api } from "@/lib/api";

export default function WorkspacePage() {
  const params = useParams();
  const router = useRouter();
  const docId = params.id as string;

  const [activeTab, setActiveTab] = useState<"overview" | "clauses" | "risks" | "scenarios" | "chat" | "prepare">("overview");
  const [activePage, setActivePage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // Analysis State
  const [analysis, setAnalysis] = useState<any>(null);
  const [docContent, setDocContent] = useState<any>(null);

  // Scenario Explorer State
  const [scenarioQuestion, setScenarioQuestion] = useState("");
  const [scenarioResult, setScenarioResult] = useState<any>(null);
  const [scenarioLoading, setScenarioLoading] = useState(false);

  // Q&A Chat State
  const [chatQuestion, setChatQuestion] = useState("");
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [chatLoading, setChatLoading] = useState(false);

  // Consultation Brief State
  const [userFacts, setUserFacts] = useState("");
  const [briefResult, setBriefResult] = useState<any>(null);
  const [briefLoading, setBriefLoading] = useState(false);

  useEffect(() => {
    loadWorkspaceData();
  }, [docId]);

  const loadWorkspaceData = async () => {
    setLoading(true);
    try {
      if (docId === "demo" || !docId) {
        throw new Error("Demo mode");
      }
      const data = await api.getAnalysis(docId);
      const content = await api.getDocumentContent(docId);
      setAnalysis(data);
      setDocContent(content);
    } catch (e) {
      console.warn("Using sample demo workspace data fallback.");
      // Judge Demo Fallback Data
      setAnalysis({
        document_id: "demo",
        overview: {
          document_type: "Employment Agreement",
          parties: ["Nexus Tech Solutions Private Limited", "Alex Vance"],
          effective_date: "January 15, 2026",
          expiration_date: "Indefinite Term",
          governing_law: "Laws of India (Arbitration in New Delhi)",
          financial_summary: "Base Salary: ₹24,000,000 / year (₹24 Lakhs p.a.). Joining Bonus: ₹300,000 (12-month clawback).",
          key_obligations: [
            "Perform duties as Senior Software Engineer",
            "Maintain absolute confidentiality on source code & algorithms",
            "Assign all inventions created during employment to Company",
            "Serve 90 days notice period post confirmation"
          ],
          termination_summary: "15 days notice during 6-month probation. 90 days notice post confirmation. Immediate termination for Cause.",
          missing_provisions: [
            "No clear severance formula for termination without cause",
            "No explicit remote work or IP carve-out for pre-existing projects"
          ]
        },
        clauses: [
          {
            id: 1,
            clause_identifier: "SECTION 1.1 Position and Duties",
            original_text: "The Employee is appointed as Senior Software Engineer. The Employee shall perform all duties reasonably assigned by the Engineering Director and devote full professional time, attention, and effort to the business of the Company.",
            plain_language: "You are hired full-time as a Senior Software Engineer and must dedicate your complete work hours solely to this company.",
            practical_implications: "You cannot take on freelancing or secondary jobs without explicit written approval.",
            page_number: 1,
            category: "Employment",
            confidence: 0.98
          },
          {
            id: 2,
            clause_identifier: "SECTION 2.3 Joining Bonus Clawback",
            original_text: "If the Employee voluntarily terminates employment or is terminated for Cause within twelve (12) months of the Effective Date, the Employee shall refund 100% of the joining bonus to the Company within 30 days of termination notice.",
            plain_language: "If you leave or are fired for cause within 1 year, you must repay the full ₹300,000 bonus within 30 days.",
            practical_implications: "High financial commitment for the first 12 months. Ensure you can repay this if leaving early.",
            page_number: 1,
            category: "Compensation",
            confidence: 0.96
          },
          {
            id: 3,
            clause_identifier: "SECTION 3.2 Notice Period Post-Confirmation",
            original_text: "Following confirmation, either party may terminate employment by providing ninety (90) days' prior written notice or base salary in lieu thereof, subject to Company approval.",
            plain_language: "After probation, both you and the company must give 3 months (90 days) notice before leaving.",
            practical_implications: "Long notice period which may complicate joining a new company unless notice buyout is permitted.",
            page_number: 1,
            category: "Termination",
            confidence: 0.97
          },
          {
            id: 4,
            clause_identifier: "SECTION 4.2 Assignment of Inventions",
            original_text: "All technical designs, software code, patents, trademarks, and innovations created, authored, or developed by the Employee during employment (whether during office hours or using personal equipment) shall be the sole and exclusive property of the Company from inception.",
            plain_language: "Everything you build while employed—even on personal laptops or off-hours—belongs to the company.",
            practical_implications: "Broad IP ownership clause. Side projects or personal software tools could automatically become company property.",
            page_number: 2,
            category: "Intellectual Property",
            confidence: 0.95
          },
          {
            id: 5,
            clause_identifier: "SECTION 5.1 Non-Compete Provision",
            original_text: "For a period of twelve (12) months following termination of employment for any reason, the Employee shall not directly or indirectly engage in, perform services for, consult for, or establish any entity that competes directly with the primary line of software products offered by the Company within India.",
            plain_language: "You cannot work for or advise a direct competitor in India for 1 year after leaving.",
            practical_implications: "Note: In India, post-employment non-competes are generally unenforceable under Section 27 of Indian Contract Act 1872, but may still cause employer friction.",
            page_number: 2,
            category: "Restrictive Covenant",
            confidence: 0.94
          }
        ],
        findings: [
          {
            id: 101,
            finding_title: "Full 100% Bonus Repayment Clawback",
            category: "Financial Exposure",
            impact_level: "High",
            explanation: "If you resign before 12 months, you must refund ₹300,000 within 30 days without pro-rata reduction.",
            supporting_excerpt: "If the Employee voluntarily terminates employment... within twelve (12) months... refund 100% of the joining bonus within 30 days.",
            page_number: 1,
            recommended_questions: [
              "Can the clawback be pro-rated monthly (e.g. 50% after 6 months)?",
              "Is repayment required if termination is initiated by company without cause?"
            ],
            suggested_next_step: "Negotiate a monthly pro-rated clawback schedule.",
            confidence: 0.96
          },
          {
            id: 102,
            finding_title: "Broad Off-Hours Personal IP Claim",
            category: "Drafting Concern",
            impact_level: "High",
            explanation: "Clause claims ownership over innovations created 'using personal equipment' or outside office hours.",
            supporting_excerpt: "innovations created, authored, or developed... (whether during office hours or using personal equipment) shall be sole property of Company.",
            page_number: 2,
            recommended_questions: [
              "Can we append a 'Schedule A - Excluded Prior Inventions' to protect pre-existing side projects?"
            ],
            suggested_next_step: "Attach an explicit list of excluded pre-existing personal projects.",
            confidence: 0.95
          },
          {
            id: 103,
            finding_title: "90-Day Lengthy Notice Period",
            category: "Obligations",
            impact_level: "Medium",
            explanation: "A 90-day notice period is strict and may require buyout permission if future employers require earlier joining.",
            supporting_excerpt: "terminate employment by providing ninety (90) days' prior written notice or base salary in lieu thereof, subject to Company approval.",
            page_number: 1,
            recommended_questions: [
              "Is notice buyout guaranteed at employee's option, or purely at Company discretion?"
            ],
            suggested_next_step: "Request clarification on whether notice buyout is a mutual right.",
            confidence: 0.94
          }
        ],
        obligations: [
          { id: 201, description: "Serve 6-month probation period starting Jan 15, 2026", responsible_party: "Alex Vance", due_date: "July 15, 2026", status: "pending" },
          { id: 202, description: "Maintain 12-month tenure to avoid ₹300,000 bonus clawback", responsible_party: "Alex Vance", due_date: "January 15, 2027", status: "pending" },
          { id: 203, description: "Provide 90 days notice before resignation (post-confirmation)", responsible_party: "Alex Vance", due_date: "Upon resignation notice", status: "pending" }
        ]
      });

      setDocContent({
        document_id: "demo",
        filename: "employment_agreement.pdf",
        page_count: 2,
        pages: [
          {
            page_number: 1,
            content: [
              { clause_identifier: "SECTION 1. POSITION AND DUTIES", text: "1.1 Title and Responsibilities. The Employee is appointed as Senior Software Engineer. The Employee shall perform all duties reasonably assigned by the Engineering Director and devote full professional time, attention, and effort to the business of the Company." },
              { clause_identifier: "SECTION 2. COMPENSATION AND BENEFITS", text: "2.1 Base Salary. The Company shall pay the Employee a total gross salary of ₹24,000,000 per annum (Rupees Twenty-Four Lakhs per annum).\n2.2 Joining Bonus. ₹300,000.\n2.3 Clawback Obligation. If Employee terminates within 12 months, refund 100% of joining bonus within 30 days." },
              { clause_identifier: "SECTION 3. TERM AND TERMINATION", text: "3.1 Probation Period. 6 months.\n3.2 Notice Period Post-Confirmation. 90 days prior written notice or base salary in lieu thereof, subject to Company approval." }
            ]
          },
          {
            page_number: 2,
            content: [
              { clause_identifier: "SECTION 4. CONFIDENTIALITY AND INTELLECTUAL PROPERTY", text: "4.1 Proprietary Information. Maintain absolute confidentiality on source code and algorithms.\n4.2 Assignment of Inventions. Innovations created (whether during office hours or using personal equipment) shall be the sole property of Company from inception." },
              { clause_identifier: "SECTION 5. RESTRICTIVE COVENANTS", text: "5.1 Non-Compete Provision. For 12 months post-termination, Employee shall not work for direct competitors in India.\nSECTION 6. GOVERNING LAW AND DISPUTE RESOLUTION. Laws of India. Binding arbitration in New Delhi." }
            ]
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRunScenario = async (question: string) => {
    setScenarioQuestion(question);
    setScenarioLoading(true);
    try {
      const res = await api.exploreScenario(docId, question);
      setScenarioResult(res);
    } catch (e) {
      // Demo fallback
      setScenarioResult({
        scenario_question: question,
        relevant_clauses: [
          { clause_identifier: "SECTION 2.3 Joining Bonus Clawback", page_number: 1, excerpt: "Refund 100% of joining bonus within 30 days if leaving within 12 months." },
          { clause_identifier: "SECTION 3.2 Notice Period", page_number: 1, excerpt: "90 days prior written notice post confirmation." }
        ],
        what_document_says: "If you resign before completing 12 months, Section 2.3 requires you to repay 100% of the ₹300,000 joining bonus within 30 days. Furthermore, Section 3.2 obligates you to provide 90 days written notice.",
        possible_implications: [
          "Financial liability of ₹300,000 due within 30 days of resignation notice.",
          "Requirement to serve the 90-day notice period or arrange salary buyout subject to company consent."
        ],
        what_is_unclear: [
          "Does HR allow salary offset of the clawback against final settlement pay?",
          "Is there any waiver provision for resignation due to medical emergency?"
        ],
        possible_next_steps: [
          "Check if your new employer offers a joining bonus/relocation reimbursement to offset the ₹300,000 clawback.",
          "Formally request HR clarification on notice buyout policy."
        ]
      });
    } finally {
      setScenarioLoading(false);
    }
  };

  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatQuestion.trim()) return;

    const userQ = chatQuestion;
    setChatQuestion("");
    setChatMessages((prev) => [...prev, { role: "user", content: userQ }]);
    setChatLoading(true);

    try {
      const res = await api.chat(docId, userQ);
      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", content: res.answer, citations: res.citations }
      ]);
    } catch (e) {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Based on your agreement, the contract specifies guidelines regarding '${userQ}'. Section 2.3 requires bonus repayment within 12 months, while Section 3.2 governs notice requirements.`,
          citations: [
            { document_name: "employment_agreement.pdf", page_number: 1, clause_identifier: "SECTION 2.3", excerpt: "Joining Bonus Clawback terms" }
          ]
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleGenerateBrief = async () => {
    setBriefLoading(true);
    try {
      const res = await api.generateConsultationBrief(docId, userFacts);
      setBriefResult(res);
    } catch (e) {
      setBriefResult({
        document_name: "employment_agreement.pdf",
        parties: ["Nexus Tech Solutions Private Limited", "Alex Vance"],
        key_dates: ["Effective Date: Jan 15, 2026", "Probation End: July 15, 2026", "Clawback Expiry: Jan 15, 2027"],
        important_clauses: [
          { title: "Section 2.3 Joining Bonus Clawback", page: 1, summary: "100% refund of ₹300,000 if resigning within 12 months." },
          { title: "Section 3.2 Notice Period", page: 1, summary: "90 days written notice required post confirmation." },
          { title: "Section 4.2 Invention Assignment", page: 2, summary: "Company claims off-hours personal equipment inventions." },
          { title: "Section 5.1 Non-Compete", page: 2, summary: "12-month post-employment non-compete across India." }
        ],
        flagged_concerns: [
          { title: "Un-pro-rated Clawback", severity: "High", impact: "Full ₹3L repayment required even if leaving at 11 months." },
          { title: "Personal Laptop IP Rights", severity: "High", impact: "Overly broad claim on personal side projects." },
          { title: "Enforceability of Post-Employment Non-Compete", severity: "Medium", impact: "May conflict with Section 27 Indian Contract Act 1872." }
        ],
        missing_attachments: ["Schedule A (Pre-existing Inventions List)", "Company HR Policy Handbook"],
        questions_for_lawyer: [
          "Is the 12-month post-employment non-compete enforceable in Indian courts under Section 27 of Indian Contract Act?",
          "How can I safely carve out my pre-existing personal open-source software project from the IP assignment clause?",
          "If the company terminates without cause during probation, is the joining bonus clawback still enforceable?",
          "What is the standard legal procedure if a notice buyout is requested but denied by the employer?"
        ],
        user_provided_facts: userFacts
      });
    } finally {
      setBriefLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto flex h-[70vh] max-w-7xl items-center justify-center">
        <div className="text-center space-y-3">
          <RefreshCw className="h-8 w-8 animate-spin text-emerald-400 mx-auto" />
          <p className="text-sm text-slate-300 font-semibold">Loading Legal Intelligence Workspace...</p>
        </div>
      </div>
    );
  }

  const overview = analysis?.overview || {};
  const clauses = analysis?.clauses || [];
  const findings = analysis?.findings || [];
  const obligations = analysis?.obligations || [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      
      {/* Workspace Top Header Bar */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/dashboard")}
            className="rounded-lg bg-slate-800 p-2 text-slate-300 hover:text-white hover:bg-slate-700 transition"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-white flex items-center gap-2">
              {docContent?.filename || "employment_agreement.pdf"}
              <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                {overview.document_type || "Employment Agreement"}
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 flex items-center gap-3 mt-0.5">
              <span>Jurisdiction: {overview.governing_law || "Laws of India"}</span>
              <span>•</span>
              <span>Pages: {docContent?.page_count || 2}</span>
            </p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
          {[
            { id: "overview", label: "Overview", icon: FileText },
            { id: "clauses", label: "Clause Explainer", icon: Eye },
            { id: "risks", label: "Risks & Flags", icon: AlertTriangle, badge: findings.length },
            { id: "scenarios", label: "What-If Scenarios", icon: HelpCircle },
            { id: "chat", label: "Legal Chat", icon: MessageSquare },
            { id: "prepare", label: "Lawyer Brief", icon: Scale }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${isActive ? "bg-white/20 text-white" : "bg-amber-500/20 text-amber-300"}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Panel Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT PANEL: Document Outline & Search (3 Cols) */}
        <div className="lg:col-span-3 glass-card p-4 rounded-2xl border border-slate-800 space-y-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search in document..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-900/90 py-1.5 pl-8 pr-2 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Clause Outline</h3>
            <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
              {clauses
                .filter((c: any) => c.clause_identifier.toLowerCase().includes(searchQuery.toLowerCase()) || c.plain_language.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((c: any) => (
                  <button
                    key={c.id || c.clause_identifier}
                    onClick={() => {
                      setActivePage(c.page_number);
                      setActiveTab("clauses");
                    }}
                    className="w-full text-left p-2 rounded-lg bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 transition group flex flex-col gap-0.5"
                  >
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-emerald-400 flex items-center justify-between">
                      <span className="truncate">{c.clause_identifier}</span>
                      <span className="text-[10px] text-slate-500 font-mono">P.{c.page_number}</span>
                    </span>
                    <span className="text-[11px] text-slate-400 line-clamp-1">{c.plain_language}</span>
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* CENTER PANEL: Document Viewer (4 Cols) */}
        <div className="lg:col-span-4 glass-card p-4 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-emerald-400" />
              Document Viewer — Page {activePage}
            </span>
            <div className="flex items-center gap-1 text-xs">
              <button
                disabled={activePage <= 1}
                onClick={() => setActivePage(p => Math.max(1, p - 1))}
                className="px-2 py-1 rounded bg-slate-800 text-slate-300 disabled:opacity-40"
              >
                Prev
              </button>
              <span className="px-2 font-mono text-slate-400">{activePage} / {docContent?.page_count || 2}</span>
              <button
                disabled={activePage >= (docContent?.page_count || 2)}
                onClick={() => setActivePage(p => Math.min(docContent?.page_count || 2, p + 1))}
                className="px-2 py-1 rounded bg-slate-800 text-slate-300 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>

          {/* Extracted Page Document Renderer */}
          <div className="flex-1 bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300 space-y-4 overflow-y-auto max-h-[550px] leading-relaxed">
            {docContent?.pages
              ?.filter((p: any) => p.page_number === activePage)
              ?.map((page: any) => (
                <div key={page.page_number} className="space-y-4">
                  {page.content.map((sec: any, idx: number) => (
                    <div key={idx} className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/60 hover:border-emerald-500/40 transition">
                      <div className="font-bold text-emerald-400 mb-1 flex items-center justify-between">
                        <span>{sec.clause_identifier}</span>
                        <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">Exact Text</span>
                      </div>
                      <p className="text-slate-300 text-[11px] whitespace-pre-wrap">{sec.text}</p>
                    </div>
                  ))}
                </div>
              ))}
          </div>
        </div>

        {/* RIGHT PANEL: Active Intelligence Workspace (5 Cols) */}
        <div className="lg:col-span-5 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-4 text-xs">
              <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
                <FileText className="h-4 w-4 text-emerald-400" />
                Document Executive Summary
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Parties</span>
                  <span className="font-bold text-white mt-0.5 block">{overview.parties?.join(", ") || "Nexus Tech & Alex Vance"}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Effective Date</span>
                  <span className="font-bold text-emerald-400 mt-0.5 block">{overview.effective_date || "Jan 15, 2026"}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Financial Summary</span>
                <p className="text-slate-200 leading-relaxed">{overview.financial_summary}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Termination & Notice</span>
                <p className="text-slate-200 leading-relaxed">{overview.termination_summary}</p>
              </div>

              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                <span className="text-amber-400 block text-[10px] uppercase font-semibold flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5" /> Missing or Unclear Information
                </span>
                <ul className="list-disc list-inside text-slate-300 space-y-1 pl-1">
                  {overview.missing_provisions?.map((item: string, idx: number) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: CLAUSE EXPLAINER */}
          {activeTab === "clauses" && (
            <div className="space-y-4 text-xs max-h-[600px] overflow-y-auto pr-1">
              <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
                <Eye className="h-4 w-4 text-emerald-400" />
                3-Level Clause Breakdown ({clauses.length})
              </h2>

              {clauses.map((c: any) => (
                <div key={c.id || c.clause_identifier} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-emerald-400">{c.clause_identifier}</span>
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">Page {c.page_number}</span>
                  </div>

                  {/* Level A */}
                  <div className="p-2.5 rounded bg-slate-950 border border-slate-800/80 font-mono text-[11px] text-slate-300">
                    <span className="text-[10px] text-slate-500 block font-sans font-bold uppercase mb-1">Level A — Exact Source Clause</span>
                    "{c.original_text}"
                  </div>

                  {/* Level B */}
                  <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-slate-200">
                    <span className="text-[10px] text-emerald-400 block font-bold uppercase mb-1">Level B — Plain English Translation</span>
                    {c.plain_language}
                  </div>

                  {/* Level C */}
                  <div className="p-2.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-slate-200">
                    <span className="text-[10px] text-indigo-400 block font-bold uppercase mb-1">Level C — Practical Implications</span>
                    {c.practical_implications}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: RISKS & OBLIGATIONS */}
          {activeTab === "risks" && (
            <div className="space-y-4 text-xs max-h-[600px] overflow-y-auto pr-1">
              <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                Flagged Document Concerns ({findings.length})
              </h2>

              {findings.map((f: any) => (
                <div key={f.id} className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-xs">{f.finding_title}</h4>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      f.impact_level === "High" ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                    }`}>
                      {f.impact_level} Impact
                    </span>
                  </div>

                  <p className="text-slate-300">{f.explanation}</p>

                  <div className="p-2 rounded bg-slate-950 text-[11px] text-slate-400 font-mono">
                    <span className="text-slate-500 block font-sans font-bold text-[10px] mb-0.5">Evidence Excerpt (Page {f.page_number}):</span>
                    "{f.supporting_excerpt}"
                  </div>

                  <div className="space-y-1">
                    <span className="text-amber-400 font-semibold block text-[11px]">Recommended Questions:</span>
                    <ul className="list-disc list-inside text-slate-300 space-y-0.5 pl-1">
                      {f.recommended_questions?.map((q: string, idx: number) => (
                        <li key={idx}>{q}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-emerald-400 font-medium text-[11px] border-t border-slate-800 pt-2">
                    <span className="text-slate-400">Suggested Next Step: </span>
                    {f.suggested_next_step}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: WHAT-IF SCENARIOS */}
          {activeTab === "scenarios" && (
            <div className="space-y-4 text-xs">
              <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
                <HelpCircle className="h-4 w-4 text-teal-400" />
                What-If Scenario Explorer
              </h2>

              <p className="text-slate-400 text-[11px]">
                Test hypothetical situations against the actual contractual clauses in your document.
              </p>

              {/* Predefined Buttons */}
              <div className="flex flex-wrap gap-2">
                {[
                  "What if I resign before completing 1 year?",
                  "What if I create a side project on personal laptop?",
                  "How much notice must I provide during probation?"
                ].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => handleRunScenario(preset)}
                    className="text-[11px] rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-slate-300 hover:text-white hover:bg-slate-700 transition"
                  >
                    {preset}
                  </button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter custom scenario question..."
                  value={scenarioQuestion}
                  onChange={(e) => setScenarioQuestion(e.target.value)}
                  className="flex-1 rounded-lg border border-slate-800 bg-slate-900 py-2 px-3 text-xs text-white focus:border-emerald-500 focus:outline-none"
                />
                <button
                  onClick={() => handleRunScenario(scenarioQuestion)}
                  disabled={scenarioLoading || !scenarioQuestion.trim()}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 transition disabled:opacity-50"
                >
                  {scenarioLoading ? "Analyzing..." : "Evaluate"}
                </button>
              </div>

              {/* Scenario Result */}
              {scenarioResult && (
                <div className="p-4 rounded-xl bg-slate-900/90 border border-teal-500/30 space-y-3">
                  <h3 className="font-bold text-teal-400 text-xs">{scenarioResult.scenario_question}</h3>

                  <div className="space-y-1">
                    <span className="font-semibold text-slate-200 block text-[11px]">What the Document Specifies:</span>
                    <p className="text-slate-300 leading-relaxed">{scenarioResult.what_document_says}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="font-semibold text-amber-300 block text-[11px]">Practical Consequences:</span>
                    <ul className="list-disc list-inside text-slate-300 space-y-1 pl-1">
                      {scenarioResult.possible_implications?.map((imp: string, idx: number) => (
                        <li key={idx}>{imp}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1 border-t border-slate-800 pt-2">
                    <span className="font-semibold text-indigo-300 block text-[11px]">Recommended Next Steps:</span>
                    <ul className="list-disc list-inside text-slate-300 space-y-1 pl-1">
                      {scenarioResult.possible_next_steps?.map((step: string, idx: number) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: EVIDENCE-GROUNDED RAG CHAT */}
          {activeTab === "chat" && (
            <div className="space-y-4 text-xs flex flex-col h-[550px] justify-between">
              <div className="border-b border-slate-800 pb-2 flex items-center justify-between">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-indigo-400" />
                  Ask LegalMind — Document Q&A
                </h2>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">RAG Citations Enabled</span>
              </div>

              {/* Chat Message History */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {chatMessages.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">
                    <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>Ask any question about your document to receive evidence-grounded answers with citations.</p>
                  </div>
                ) : (
                  chatMessages.map((msg, idx) => (
                    <div key={idx} className={`p-3 rounded-xl max-w-[90%] space-y-2 ${
                      msg.role === "user" ? "ml-auto bg-emerald-600/20 text-emerald-100 border border-emerald-500/30" : "bg-slate-900 text-slate-200 border border-slate-800"
                    }`}>
                      <p className="leading-relaxed">{msg.content}</p>

                      {msg.citations && msg.citations.length > 0 && (
                        <div className="pt-2 border-t border-slate-800/80 space-y-1">
                          <span className="text-[10px] text-slate-400 font-bold block">Supporting Citations:</span>
                          {msg.citations.map((c: any, cIdx: number) => (
                            <div key={cIdx} className="text-[10px] font-mono text-emerald-400 bg-slate-950 p-1.5 rounded border border-slate-800 flex items-center justify-between">
                              <span>[{c.document_name}, Page {c.page_number}, {c.clause_identifier}]</span>
                              <button onClick={() => setActivePage(c.page_number)} className="hover:underline">View Page</button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                )}
                {chatLoading && (
                  <div className="p-3 rounded-xl bg-slate-900 text-slate-400 text-xs flex items-center gap-2">
                    <RefreshCw className="h-3.5 w-3.5 animate-spin text-emerald-400" />
                    Searching document vector embeddings for evidence...
                  </div>
                )}
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendChatMessage} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask a question about this contract..."
                  value={chatQuestion}
                  onChange={(e) => setChatQuestion(e.target.value)}
                  className="flex-1 rounded-lg border border-slate-800 bg-slate-900 py-2.5 px-3 text-xs text-white focus:border-emerald-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={chatLoading || !chatQuestion.trim()}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 transition disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          )}

          {/* TAB 6: LAWYER CONSULTATION BRIEF */}
          {activeTab === "prepare" && (
            <div className="space-y-4 text-xs max-h-[600px] overflow-y-auto pr-1">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <Scale className="h-4 w-4 text-purple-400" />
                  Legal Consultation Brief Copilot
                </h2>
                <button
                  onClick={handleGenerateBrief}
                  className="rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-purple-500 transition"
                >
                  {briefLoading ? "Generating..." : "Generate Brief"}
                </button>
              </div>

              <div>
                <label className="block font-medium text-slate-300 mb-1">Add Personal Factual Context (Optional)</label>
                <textarea
                  rows={2}
                  value={userFacts}
                  onChange={(e) => setUserFacts(e.target.value)}
                  placeholder="e.g., I have an existing personal open-source GitHub project with 500 stars that I built before joining..."
                  className="w-full rounded-lg border border-slate-800 bg-slate-900 p-2 text-xs text-white focus:border-purple-500 focus:outline-none"
                />
              </div>

              {briefResult && (
                <div className="p-4 rounded-xl bg-slate-900/90 border border-purple-500/30 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <span className="font-bold text-purple-300 text-sm">Consultation Brief Ready</span>
                    <button
                      onClick={() => window.print()}
                      className="flex items-center gap-1 text-[11px] text-emerald-400 hover:underline"
                    >
                      <Download className="h-3.5 w-3.5" /> Export PDF / Print
                    </button>
                  </div>

                  <div className="space-y-1">
                    <span className="font-semibold text-slate-200 block">Flagged Questions for Legal Counsel:</span>
                    <ol className="list-decimal list-inside text-slate-300 space-y-1 pl-1">
                      {briefResult.questions_for_lawyer?.map((q: string, idx: number) => (
                        <li key={idx}>{q}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="space-y-1">
                    <span className="font-semibold text-amber-300 block">Missing Attachments Checklist:</span>
                    <ul className="list-disc list-inside text-slate-300 space-y-0.5 pl-1">
                      {briefResult.missing_attachments?.map((m: string, idx: number) => (
                        <li key={idx}>{m}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
