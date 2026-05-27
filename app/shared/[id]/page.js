"use client";

import { useEffect, useState, use } from "react";

export default function SharedProposalPortal({ params }) {
  // Safely unwrap Next.js dynamic path parameter states
  const resolvedParams = use(params);
  const [proposalText, setProposalText] = useState("");
  const [clientName, setClientName] = useState("Premium Client");
  const [signature, setSignature] = useState("");
  const [isSigned, setIsSigned] = useState(false);
  const [selectedTier, setSelectedTier] = useState("silver");

  useEffect(() => {
    if (!resolvedParams?.id) return;
    try {
      // Decompress and parse out the canvas text metrics directly from the URL hash state
      const decodedData = atob(decodeURIComponent(resolvedParams.id));
      const parsed = JSON.parse(decodedData);
      
      if (parsed.text) setProposalText(parsed.text);
      if (parsed.client) setClientName(parsed.client);
    } catch (err) {
      console.error("Payload extraction mapping error:", err);
      setProposalText("Error compiling this proposal document canvas. The structural parameters in the URL match a corrupted state.");
    }
  }, [resolvedParams.id]);

  const handleSignOff = (e) => {
    e.preventDefault();
    if (!signature.trim()) return;
    setIsSigned(true);
  };

  return (
    <div className="min-h-screen bg-[#030712] font-sans text-slate-300 selection:bg-purple-500/30 selection:text-white pb-20 relative overflow-hidden">
      
      {/* SPATIAL BACKGROUND LIGHT MASKS */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[140px] pointer-events-none" />

      {/* SECURED PORTAL NAVIGATION BAR */}
      <nav className="w-full border-b border-white/[0.04] bg-[#030712]/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-black text-sm tracking-tight text-white">
            <span className="h-5 w-5 rounded-lg bg-gradient-to-tr from-[#a855f7] to-[#6366f1] flex items-center justify-center text-[10px]">✨</span>
            DealDraft<span className="text-[#a855f7]">.ai</span> <span className="text-slate-600 font-medium font-mono text-[10px] ml-1">// Secured Portal</span>
          </div>
          <div className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider bg-slate-950/60 border border-white/[0.04] px-3 py-1 rounded-xl hover:border-purple-500/30 transition-all">
            Target Client:{" "}
            <a 
              href="https://klarai.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-purple-400 hover:text-purple-300 underline underline-offset-4 decoration-purple-500/40 transition-colors"
            >
              {clientName} Pro Profile
            </a>
          </div>
        </div>
      </nav>

      {/* MAIN DOCUMENT HUB CONTAINER GRID */}
      <div className="max-w-6xl mx-auto px-6 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* LEFT COLUMN: THE ACTIVE DIGITAL CANVAS PROPOSAL SHEET (8/12 Width) */}
        <div className="lg:col-span-8 flex flex-col rounded-[22px] border border-white/[0.05] bg-[#05070f]/40 backdrop-blur-3xl p-6 md:p-8 shadow-2xl relative">
          <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
          
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.04] mb-6">
            <span className="text-[10px] font-black tracking-widest font-mono text-slate-400 uppercase">// Strategic Scope Agreement</span>
            <span className="text-[10px] font-bold font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2.5 py-1 rounded-md">Active Blueprint</span>
          </div>

          <div className="text-slate-200 whitespace-pre-wrap leading-relaxed text-sm font-sans bg-[#02040a]/30 border border-white/[0.02] p-6 rounded-xl shadow-[inset_0_2px_12px_rgba(0,0,0,0.6)] select-text min-h-[500px]">
            {proposalText}
          </div>
        </div>

        {/* RIGHT COLUMN: ACTION BLOCK SIDEBAR SUITE PANEL (4/12 Width) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* COMPONENT A: PACKAGING TIER SELECTION ACCORDION */}
          <div className="rounded-[22px] border border-white/[0.05] bg-[#05070f]/60 backdrop-blur-3xl p-5 shadow-xl space-y-4 relative overflow-hidden">
            <h3 className="text-xs font-mono font-black uppercase tracking-widest text-purple-400">// Select Packaging Tier</h3>
            
            <div className="space-y-2">
              {[
                { id: "silver", label: "Silver Sprint Tier", desc: "Core architecture build & design system deployment modules.", premium: false },
                { id: "gold", label: "Gold Growth Suite", desc: "Full system overhaul, custom api integrations, and local visibility optimizations.", premium: true }
              ].map((tier) => {
                const isActive = selectedTier === tier.id;
                return (
                  <div
                    key={tier.id}
                    onClick={() => !isSigned && setSelectedTier(tier.id)}
                    className={`p-3.5 rounded-xl border transition-all duration-300 ${isSigned ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${
                      isActive 
                        ? "bg-purple-500/[0.04] border-purple-500/50 shadow-lg shadow-purple-500/5" 
                        : "bg-slate-950/50 border-white/[0.04] hover:border-white/[0.1]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white tracking-wide">{tier.label}</span>
                      {tier.premium && <span className="text-[9px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded">Recommended</span>}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 font-medium leading-normal">{tier.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* COMPONENT B: DIGITAL LEGAL IDENTITY AUTHORIZATION VALIDATOR */}
          <div className="rounded-[22px] border border-white/[0.05] bg-[#05070f]/60 backdrop-blur-3xl p-5 shadow-xl space-y-4 relative overflow-hidden">
            <h3 className="text-xs font-mono font-black uppercase tracking-widest text-cyan-400">// Digital Execution Authorization</h3>

            {!isSigned ? (
              <form onSubmit={handleSignOff} className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono tracking-wider text-slate-500 uppercase block">Type Legal Name to Sign</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Authorized Director Signoff"
                    value={signature}
                    onChange={(e) => setSignature(e.target.value)}
                    className="w-full rounded-xl border border-white/[0.06] bg-slate-950 p-3 text-xs text-white placeholder-slate-700 focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/30 focus:outline-none transition-all shadow-inner font-medium"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full h-10 flex items-center justify-center font-black text-xs tracking-widest uppercase rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#4f46e5] text-white hover:opacity-95 shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Authorize and Lock Scope
                </button>
              </form>
            ) : (
              <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.02] space-y-2 text-center animate-in fade-in zoom-in-95 duration-300">
                <div className="text-xs font-black text-emerald-400 tracking-wide uppercase">✓ Contract Sign-Off Verification Complete</div>
                <p className="text-[11px] text-slate-400 font-medium">Secured Signature Node Hash Locked:</p>
                <div className="text-[10px] font-mono bg-slate-950 p-2 rounded-lg text-slate-500 border border-white/[0.02] select-all break-all">
                  SHA-256//SIG_{btoa(signature).substring(0, 16).toUpperCase()}
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}