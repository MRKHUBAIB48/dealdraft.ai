"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ProfileDropdown from "./ProfileDropdown";

export default function LayoutWrapper({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  const isAuthPage = pathname === "/auth";

  // EFFECT ROUTE GUARD SYSTEM ENGINE
  useEffect(() => {
    const userSession = localStorage.getItem("userLoggedIn");

    if (!userSession && !isAuthPage) {
      setIsAuthenticated(false);
      router.push("/auth");
    } else {
      setIsAuthenticated(true);
    }
    setCheckingAuth(false);
  }, [pathname, isAuthPage, router]);

  // Loading Stage template shell to smooth out early redirection screen flashing
  if (checkingAuth && !isAuthPage) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center font-sans">
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <span className="h-2 w-2 rounded-full bg-purple-500 animate-ping" />
          Synchronizing credentials cache...
        </div>
      </div>
    );
  }

  // Standalone fullscreen rendering bypass block for the Authentication screen layout view
  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-[#030712] font-sans text-slate-200 antialiased selection:bg-purple-500/30 selection:text-white">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#030712] font-sans antialiased text-slate-200 selection:bg-purple-500/30 selection:text-white">
      
      {/* GLOBAL SYSTEM ULTRA-THIN GLASSMORPHIC SCROLLBAR OVERRIDES */}
      <style dangerouslySetInnerHTML={{__html: `
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #4c1d95;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
      `}} />

      {/* FIXED PLATFORM HEADER NAVIGATION BAR */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#030712]/70 backdrop-blur-md shrink-0">
        <div className="flex h-16 items-center justify-between px-6">
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-xl hover:bg-slate-900 border border-transparent hover:border-slate-800/80 transition-all text-slate-400 hover:text-white active:scale-95 focus:outline-none"
              aria-label="Toggle Side Deck"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <Link href="/" className="flex items-center gap-3.5 font-black text-xl tracking-tight text-white group">
              <div className="relative h-8 w-8 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <svg className="h-full w-full drop-shadow-[0_4px_12px_rgba(168,85,247,0.35)]" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="50%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                    <linearGradient id="chromeGlow" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="2" width="28" height="28" rx="10" fill="#0b0f19" fillOpacity={0.6} stroke="url(#logoGrad)" strokeWidth="1.5" />
                  <circle cx="9" cy="9" r="1" fill="#3b82f6" fillOpacity={0.5} />
                  <circle cx="23" cy="9" r="1" fill="#a855f7" fillOpacity={0.5} />
                  <circle cx="9" cy="23" r="1" fill="#a855f7" fillOpacity={0.5} />
                  <circle cx="23" cy="23" r="1" fill="#3b82f6" fillOpacity={0.5} />
                  <line x1="9" y1="9" x2="23" y2="23" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="2 2" />
                  <line x1="23" y1="9" x2="9" y2="23" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="2 2" />
                  <path d="M8 12C8 10.8954 8.89543 10 10 10H22C23.1046 10 24 10.8954 24 12V22C24 23.1046 23.1046 24 22 24H10C8.89543 24 8 23.1046 8 22V12Z" fill="url(#logoGrad)" />
                  <path d="M10 10L17 17V24H10V10Z" fill="#000000" fillOpacity={0.25} />
                  <path d="M13 19.5L16.5 16L19.5 19L24 14.5" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M20.5 14.5H24V18" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="2.75" y="2.75" width="26.5" height="26.5" rx="9.25" stroke="url(#chromeGlow)" strokeWidth="1.5" pointerEvents="none" />
                </svg>
              </div>
              <span className="font-sans antialiased tracking-tight font-black text-xl text-white">DealDraft<span className="text-[#a855f7]">.ai</span></span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex text-[11px] font-bold tracking-wider uppercase bg-gradient-to-r from-[#a855f7]/10 to-[#3b82f6]/10 border border-[#a855f7]/30 px-3 py-1 rounded-xl text-purple-300">
              Pro Account
            </span>
            <ProfileDropdown />
          </div>
        </div>
      </header>

      {/* CORE FRAMEWORK WORKSPACE CONNECT LAYER */}
      <div className="flex flex-1 min-h-0">
        
        {/* SIDEBAR NAVIGATION DASHBOARD DRAWER PANEL */}
        <aside className={`border-r border-slate-900 bg-[#030712] transition-all duration-300 shrink-0 flex flex-col justify-between overflow-hidden ${sidebarOpen ? 'w-64' : 'w-0 lg:w-20'}`}>
          <div className="p-4 space-y-1.5">
            <Link href="/" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-xs tracking-wide transition-all ${pathname === "/" ? "bg-gradient-to-r from-[#a855f7]/10 to-[#3b82f6]/0 text-white border-l-2 border-[#a855f7]" : "text-slate-400 hover:bg-slate-900/60 hover:text-slate-200"}`}>
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
              {sidebarOpen && <span>Create Proposal</span>}
            </Link>

            <Link href="/result" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-xs tracking-wide transition-all ${pathname === "/result" ? "bg-gradient-to-r from-[#a855f7]/10 to-[#3b82f6]/0 text-white border-l-2 border-[#a855f7]" : "text-slate-400 hover:bg-slate-900/60 hover:text-slate-200"}`}>
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              {sidebarOpen && <span>Active Canvas Editor</span>}
            </Link>
          </div>

          {sidebarOpen && (
            <div className="p-4 m-4 rounded-xl bg-slate-900/30 border border-slate-950 space-y-1.5 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Engine Pipeline Status</p>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-emerald-400 font-semibold bg-emerald-500/5 border border-emerald-500/10 py-1.5 px-2 rounded-lg">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Synced & Operational
              </div>
            </div>
          )}
        </aside>

        {/* DYNAMIC STAGE CONTAINER MODULE VIEWPORT */}
        <div className="flex flex-col flex-1 min-w-0 bg-[#060814]/30">
          <main className="flex-1 p-4 md:p-8 overflow-y-auto custom-scrollbar">
            <div className="max-w-6xl w-full mx-auto">
              {children}
            </div>
          </main>
          {/* STRICTOR: Global layout footer removed completely from here */}
        </div>

      </div>
    </div>
  );
}