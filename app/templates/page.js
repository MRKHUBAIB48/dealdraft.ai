"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [discipline, setDiscipline] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!title.trim() || !topic.trim() || !discipline) return;

    setIsGenerating(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate",
          clientName: "Academic Candidate",
          projectScope: `Title: ${title} // Discipline: ${discipline} // Core Parameters: ${topic}`,
          layoutType: "classic",
          styleModifier: "premium"
        }),
      });

      if (!response.ok) throw new Error("Generation pipeline execution fault");

      const data = await response.json();
      localStorage.setItem("generatedProposal", data.proposal);
      localStorage.setItem("lastGeneratedClient", title);

      router.push("/result");
    } catch (err) {
      console.error(err);
      alert("Pipeline failure generating proposal layout structures.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex-1 w-full flex flex-col min-h-0 overflow-hidden bg-white">
      
      {/* WINDOW BROWSER EMBEDDED PREVIEW BAR STRIP */}
      <div className="w-full h-11 border-b border-slate-200 bg-white px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5 select-none">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200 block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200 block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200 block"></span>
          </div>
          <button className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 transition-all">
            <i className="fa-solid fa-gear text-slate-400 text-[11px]"></i> Edit
          </button>
        </div>
        <div className="flex items-center gap-6">
          <div className="w-48 h-5 bg-slate-50 border border-slate-200/60 rounded-md flex items-center justify-center text-[10px] text-slate-400 font-mono select-none">
            /
          </div>
          <div className="text-[11px] text-slate-400 font-bold cursor-pointer hover:text-slate-600 transition-all flex items-center gap-1">
            More Actions <span className="text-[8px]">▼</span>
          </div>
        </div>
      </div>

      {/* CORE INPUT GRID CONTENT BODY FRAME */}
      <div className="flex-1 w-full flex min-h-0 overflow-hidden">
        
        {/* FORM PANEL CONTAINER (Left Column) */}
        <aside className="w-[360px] border-r border-slate-200 bg-white p-6 flex flex-col gap-6 shrink-0 h-full overflow-y-auto custom-scrollbar">
          
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#f59e0b] flex items-center justify-center shadow-sm text-white text-base">
              <i className="fa-solid fa-file-invoice"></i>
            </div>
            <div>
              <h1 className="text-sm font-black tracking-tight text-slate-900 leading-tight">DealDraft.ai</h1>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mt-0.5 font-mono">Academic Proposal Engine</span>
            </div>
          </div>

          <div className="space-y-0.5 mt-1">
            <h2 className="text-sm font-black text-slate-900 tracking-tight">Configuration</h2>
            <p className="text-xs text-slate-400 font-medium">Set up your proposal parameters</p>
          </div>

          <form onSubmit={handleGenerate} className="flex-1 flex flex-col gap-5">
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Proposal Title</label>
              <input 
                type="text"
                required
                disabled={isGenerating}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Novel Approaches to CRISPR Gene Editing"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-300 focus:bg-white transition-all shadow-inner"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Research Topic</label>
              <textarea 
                required
                disabled={isGenerating}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Describe your research focus, key hypotheses, and objectives..."
                rows={4}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-300 focus:bg-white transition-all resize-none leading-relaxed shadow-inner"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Discipline</label>
              <div className="relative">
                <select
                  required
                  disabled={isGenerating}
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:border-slate-300 focus:bg-white transition-all appearance-none cursor-pointer shadow-inner"
                >
                  <option value="" disabled>Select discipline</option>
                  <option value="Biotechnology">Biotechnology & Genomics</option>
                  <option value="Computer Science">Computer Science & AI</option>
                  <option value="Quantum Physics">Quantum Physics</option>
                  <option value="Data Analytics">Data Science & Analytics</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[9px]">
                  ▼
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isGenerating || !title.trim() || !topic.trim() || !discipline}
              className="w-full h-11 rounded-xl bg-[#fde047] hover:bg-[#facc15] disabled:opacity-40 text-amber-950 text-xs font-black tracking-wider uppercase transition-all shadow-sm flex items-center justify-center gap-2 mt-auto transform active:scale-[0.99]"
            >
              {isGenerating ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-amber-950 border-t-transparent rounded-full animate-spin" />
                  <span>Compiling Matrices...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-wand-magic-sparkles text-xs"></i>
                  <span>Generate Proposal</span>
                </>
              )}
            </button>

          </form>
        </aside>

        {/* EMPTY CANVAS PLACEHOLDER BLANK DECK STATE (Right Column) */}
        <main className="flex-1 h-full bg-slate-50 p-12 flex flex-col items-center justify-center overflow-y-auto">
          <div className="flex flex-col items-center max-w-sm text-center space-y-4">
            <div className="h-16 w-16 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center text-slate-300">
              <i className="fa-regular fa-file-lines text-2xl"></i>
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-700 tracking-tight">Your proposal will appear here</h3>
              <p className="text-xs text-slate-400 font-medium leading-relaxed">Configure variables and initialize generate routine to begin academic text tracking</p>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
}