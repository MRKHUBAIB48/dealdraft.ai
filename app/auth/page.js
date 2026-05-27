"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ResultPage() {
  const [proposal, setProposal] = useState("");
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  // LIVE SETTINGS CONTROLS
  const [selectedLayout, setSelectedLayout] = useState("classic");
  const [executionModifier, setExecutionModifier] = useState("premium");

  const chatEndRef = useRef(null);
  const menuRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const storedProposal = localStorage.getItem("generatedProposal");
    if (storedProposal) setProposal(storedProposal);
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && chatHistory.length > 0) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, isMounted]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowExportMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatMessage.trim() || isUpdating) return;

    const currentInput = chatMessage;
    setChatMessage("");
    
    setChatHistory((prev) => [...prev, { role: "user", text: currentInput }]);
    setIsUpdating(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          currentProposal: proposal,
          chatMessage: currentInput,
          layoutType: selectedLayout,
          styleModifier: executionModifier
        }),
      });

      if (!response.ok) throw new Error("Revision engine pipeline failure");

      const data = await response.json();
      setProposal(data.proposal);
      localStorage.setItem("generatedProposal", data.proposal);
      setChatHistory((prev) => [...prev, { role: "system", text: `Proposal restyled into ${selectedLayout} format.` }]);
    } catch (err) {
      console.error(err);
      setChatHistory((prev) => [...prev, { role: "system", text: "Error compiling instructions." }]);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="h-[calc(100vh-6rem)] max-h-[calc(100vh-6rem)] w-full flex flex-col space-y-4 relative overflow-hidden min-h-0 select-none">
      
      {/* SPATIAL AMBIENT BACKGROUND GLOW MESHES */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#a855f7]/10 via-[#6366f1]/5 to-transparent blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[-15%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#3b82f6]/10 via-[#a855f7]/5 to-transparent blur-[130px] pointer-events-none" />

      {/* FIXED PLATFORM HEADER DASHBOARD DECK */}
      <div className="flex items-center justify-between shrink-0 z-10 px-1">
        <div className="space-y-0.5">
          <span className="text-[10px] font-black tracking-[0.25em] text-[#a855f7] uppercase font-mono">Engine Workspace // v1.2</span>
          <h1 className="text-xl font-black text-white tracking-tight">Interactive Creative Canvas</h1>
        </div>
        <Link href="/" className="h-8 px-3.5 inline-flex items-center text-xs font-bold rounded-xl bg-slate-950/40 hover:bg-slate-900 border border-white/[0.06] text-slate-300 hover:text-white transition-all backdrop-blur-xl active:scale-95 duration-200 shadow-xl">
          ← Reset
        </Link>
      </div>

      {/* INTERACTIVE LAYOUT CONFIGURATION STRIP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-[#05070f]/40 border border-white/[0.05] p-2.5 rounded-xl backdrop-blur-xl shrink-0 z-10 items-center">
        <div className="lg:col-span-3 text-left pl-1">
          <p className="text-[11px] font-bold text-white tracking-wide">Structural Blueprint Matrix</p>
          <p className="text-[10px] text-slate-500 font-medium">Select real-time formatting style</p>
        </div>
        
        {/* Layout Select Grid */}
        <div className="lg:col-span-6 grid grid-cols-4 gap-2">
          {[
            { id: "classic", label: "Classic Grid", icon: "⚡" },
            { id: "enterprise", label: "Enterprise", icon: "🏢" },
            { id: "sme", label: "SME Growth", icon: "📈" },
            { id: "sprint", label: "Rapid Sprint", icon: "⏱️" }
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedLayout(opt.id)}
              className={`h-9 rounded-lg border flex items-center justify-center gap-1.5 text-[11px] font-bold transition-all ${
                selectedLayout === opt.id 
                  ? "bg-purple-500/10 border-purple-500/50 text-purple-300 shadow-md shadow-purple-500/5" 
                  : "bg-slate-950/40 border-white/[0.04] text-slate-400 hover:text-slate-200"
              }`}
            >
              <span>{opt.icon}</span>
              <span className="hidden sm:inline">{opt.label}</span>
            </button>
          ))}
        </div>

        {/* Strategy Tone Modifier */}
        <div className="lg:col-span-3 grid grid-cols-2 gap-2">
          {[
            { id: "premium", label: "Value Lead" },
            { id: "aggressive", label: "Velocity" }
          ].map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => setExecutionModifier(mod.id)}
              className={`h-9 rounded-lg border text-[10px] uppercase font-black font-mono tracking-wider transition-all ${
                executionModifier === mod.id
                  ? "bg-gradient-to-r from-[#7c3aed]/10 to-[#4f46e5]/10 border-indigo-500/50 text-indigo-300 shadow-md"
                  : "bg-slate-950/40 border-white/[0.04] text-slate-500 hover:text-slate-300"
              }`}
            >
              {mod.label}
            </button>
          ))}
        </div>
      </div>

      {/* FIXED GRID WORKSPACE SHELL */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-5 w-full overflow-hidden min-h-0 z-10">
        
        {/* INTERACTIVE COMPONENT A: Floating Document Panel Sheet */}
        <div className="xl:col-span-7 flex flex-col rounded-[22px] border border-white/[0.05] bg-[#05070f]/40 backdrop-blur-3xl p-5 shadow-[0_25px_70px_rgba(0,0,0,0.85)] max-h-full overflow-hidden min-h-0 relative">
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-purple-500/25 to-transparent" />
          
          <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.04] mb-4 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="relative h-2 w-2 flex items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-purple-400 opacity-60 animate-ping" />
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]" />
              </div>
              <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase font-mono">Document_Base_Canvas</span>
            </div>
            
            <div className="flex items-center gap-2" ref={menuRef}>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(proposal);
                  alert("Copied directly to system clipboard!");
                }}
                className="text-[11px] h-7 px-3 rounded-lg bg-slate-950/80 border border-white/[0.04] hover:border-white/[0.1] text-slate-400 hover:text-white font-bold transition-all"
              >
                Copy
              </button>

              <div className="relative">
                <button 
                  onClick={() => setShowExportMenu(!showExportMenu)}
                  className="text-[11px] h-7 px-3.5 rounded-lg bg-gradient-to-r from-[#a855f7] to-[#6366f1] hover:opacity-95 text-white font-bold transition-all flex items-center gap-1.5 shadow-lg shadow-purple-500/10"
                >
                  Export
                  <svg className={`h-2.5 w-2.5 transition-transform duration-200 ${showExportMenu ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {showExportMenu && (
                  <div className="absolute right-0 mt-1.5 w-40 rounded-xl border border-white/[0.06] bg-[#070913] p-1 shadow-2xl z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <button onClick={() => alert('PDF Output Synced')} className="w-full flex items-center gap-2 px-2.5 py-2 text-left text-xs font-semibold rounded-lg text-slate-400 hover:bg-white/[0.03] hover:text-white transition-all">
                      PDF Document
                    </button>
                    <button onClick={() => alert('Word Output Synced')} className="w-full flex items-center gap-2 px-2.5 py-2 text-left text-xs font-semibold rounded-lg text-slate-400 hover:bg-white/[0.03] hover:text-white transition-all">
                      MS Word Asset
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar select-text min-h-0 max-h-full">
            {proposal ? (
              <div className="text-slate-200 whitespace-pre-wrap leading-relaxed text-sm font-sans bg-[#02040a]/30 border border-white/[0.02] p-6 rounded-xl shadow-[inset_0_2px_12px_rgba(0,0,0,0.6)] min-h-[400px]">
                {proposal}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 border border-dashed border-white/[0.04] rounded-xl bg-[#020307]/20 min-h-[400px]">
                <div className="h-8 w-8 rounded-xl bg-slate-950 border border-white/[0.05] flex items-center justify-center mb-3 text-slate-600">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <div className="text-[10px] font-black tracking-widest font-mono text-slate-600 uppercase">Awaiting stream configuration blueprint...</div>
              </div>
            )}
          </div>
        </div>

        {/* INTERACTIVE COMPONENT B: Translucent AI Terminal Node Workspace Console */}
        <div className="xl:col-span-5 flex flex-col rounded-[22px] border border-white/[0.05] bg-[#05070f]/40 backdrop-blur-3xl shadow-[0_25px_70px_rgba(0,0,0,0.7)] max-h-full overflow-hidden min-h-0 relative">
          
          <div className="p-3.5 border-b border-white/[0.04] bg-white/[0.01] shrink-0 flex items-center justify-between z-10">
            <div className="flex items-center gap-2.5">
              <div className="relative h-2 w-2 flex items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-cyan-400 opacity-75 animate-ping" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
              </div>
              <h3 className="text-[10px] font-black tracking-[0.18em] text-slate-400 uppercase font-mono">
                Strategy_Engine_Console
              </h3>
            </div>
            <span className="text-[9px] font-bold tracking-wider font-mono bg-white/[0.03] border border-white/[0.05] text-purple-400/80 px-2 py-0.5 rounded-md">
              LLM-CORE // L-04
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar min-h-0 max-h-full z-10 relative">
            <div className="relative rounded-xl border border-white/[0.03] bg-gradient-to-br from-[#0c0f1d] via-[#070914] to-[#02040a] p-3.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] overflow-hidden">
              <div className="flex gap-3">
                <div className="h-6 w-6 rounded-lg bg-gradient-to-tr from-[#a855f7] to-[#3b82f6] flex items-center justify-center text-xs shrink-0 shadow-md shadow-purple-500/10">
                  ✨
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white tracking-wide">AI Strategy Copilot Sync Completed</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                    Feed terminal script parameters directly into the compilation core. Try inputs like:
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1.5 mt-3 pl-9">
                {["Optimize for CRO", "Add 3-Phase Timeline", "Make Tone More Premium"].map((chipText, cIdx) => (
                  <button 
                    key={cIdx}
                    type="button"
                    onClick={() => setChatMessage(chipText)}
                    className="text-[10px] px-2.5 py-1 rounded-md bg-white/[0.02] hover:bg-purple-500/10 border border-white/[0.04] hover:border-purple-500/30 text-slate-400 hover:text-purple-300 font-medium font-mono transition-all duration-200"
                  >
                    ./{chipText.replace(/ /g, "_").toLowerCase()}
                  </button>
                ))}
              </div>
            </div>

            {chatHistory.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex gap-3 max-w-[88%] text-xs leading-relaxed ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                <div className={`h-6 w-6 rounded-md shrink-0 font-mono text-[9px] font-black flex items-center justify-center shadow-sm ${
                  msg.role === "user" 
                    ? "bg-slate-900 border border-white/[0.08] text-purple-400" 
                    : "bg-gradient-to-tr from-[#a855f7] to-[#3b82f6] text-white"
                }`}>
                  {msg.role === "user" ? "USR" : "AI"}
                </div>
                
                <div className={`p-3 rounded-xl select-text ${
                  msg.role === "user" 
                    ? "bg-gradient-to-br from-[#7c3aed]/10 via-[#6366f1]/05 to-transparent border border-purple-500/15 text-purple-100 shadow-md" 
                    : "bg-white/[0.02] border border-white/[0.04] text-slate-300 font-medium"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isUpdating && (
              <div className="mr-auto flex gap-3 max-w-[85%] animate-pulse">
                <div className="h-6 w-6 rounded-md bg-slate-900 border border-white/[0.04] text-slate-600 flex items-center justify-center text-[8px] font-black font-mono">
                  ...
                </div>
                <div className="p-3 rounded-xl bg-white/[0.01] border border-white/[0.03] text-xs text-slate-500 flex items-center gap-3">
                  <div className="flex gap-1">
                    <span className="h-1 w-1 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.3s]" />
                    <span className="h-1 w-1 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.15s]" />
                    <span className="h-1 w-1 rounded-full bg-blue-500 animate-bounce" />
                  </div>
                  <span className="font-mono text-[11px]">Executing_re-compilation_sequence...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-3.5 border-t border-white/[0.04] bg-[#020307]/60 flex gap-3 shrink-0 z-10 relative">
            <div className="flex-1 relative flex items-center">
              <input
                type="text"
                disabled={isUpdating}
                placeholder="Inject execution prompt scripts or layout tweaks..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="w-full rounded-xl border border-white/[0.06] bg-slate-950/80 p-3 pr-10 text-xs text-white placeholder-slate-600 focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/30 focus:outline-none transition-all duration-300 disabled:opacity-30 font-medium shadow-[inset_0_2px_8px_rgba(0,0,0,0.8)]"
              />
              <span className="absolute right-3.5 text-[10px] font-mono text-slate-600 select-none pointer-events-none">
                ⏎
              </span>
            </div>
            
            <button
              type="submit"
              disabled={isUpdating || !chatMessage.trim()}
              className="h-10 px-4 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#4f46e5] text-white text-xs font-black tracking-wider uppercase hover:opacity-95 shadow-lg shadow-purple-500/10 active:scale-[0.97] transition-all disabled:opacity-10"
            >
              Execute
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}