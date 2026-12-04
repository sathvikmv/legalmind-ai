import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "LegalMind AI — AI Legal Document Intelligence & Access Platform",
  description: "Turn complex agreements into clear explanations, evidence-backed insights, important obligations, and practical next steps — powered by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0B0F19] text-[#F8FAFC] antialiased flex flex-col selection:bg-emerald-500/30 selection:text-emerald-200">
        <Navbar />
        <main className="flex-1">{children}</main>
        
        {/* Footer */}
        <footer className="border-t border-slate-800/60 bg-[#080B12] py-8 text-xs text-slate-400">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-200">LEGALMIND AI</span>
              <span className="text-emerald-400 font-medium">— Built for Google</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="/settings" className="hover:text-emerald-400 transition">Privacy & Responsible AI</a>
              <a href="/settings" className="hover:text-emerald-400 transition">Terms of Service</a>
              <a href="/settings" className="hover:text-emerald-400 transition">Disclaimer</a>
            </div>
            <div className="text-slate-500">
              © 2026 LegalMind AI. Powered by Google Gemini AI. Not a law firm.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
