"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Scale, FileText, GitCompare, Calendar, Settings, Upload, Sparkles } from "lucide-react";
import { setAuthToken } from "@/lib/api";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleJudgeDemo = () => {
    setAuthToken("demo_token_judge");
    router.push("/workspace/demo");
  };

  const navLinks = [
    { name: "Dashboard", href: "/dashboard", icon: FileText },
    { name: "Upload Contract", href: "/upload", icon: Upload },
    { name: "Contract Comparison", href: "/compare", icon: GitCompare },
    { name: "Obligations Tracker", href: "/obligations", icon: Calendar },
    { name: "Settings & Privacy", href: "/settings", icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#0B0F19]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 transition hover:opacity-90">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-indigo-500 p-0.5 shadow-lg shadow-emerald-500/20">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#0B0F19]">
              <Scale className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-white text-lg leading-tight flex items-center gap-1.5">
              LEGALMIND <span className="text-emerald-400 text-xs px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 font-medium">AI</span>
            </span>
            <span className="text-[10px] text-slate-400 tracking-wide font-medium">Legal Intelligence & Access</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || pathname?.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? "bg-slate-800/90 text-emerald-400 border border-emerald-500/20 shadow-sm"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-emerald-400" : "text-slate-400"}`} />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleJudgeDemo}
            className="flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20 shadow-sm hover:border-amber-500/50"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
            <span>Judge Demo (1-Click)</span>
          </button>

          <Link
            href="/upload"
            className="hidden sm:flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 shadow-md shadow-emerald-600/20"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Analyze Doc</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
