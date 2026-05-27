"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext";
import { jsPDF } from "jspdf";

export default function Home() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [proposalCount, setProposalCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!user) {
        router.push("/login");
      } else {
        const saved = JSON.parse(localStorage.getItem("savedProposals") || "[]");
        const userProposals = saved.filter(p => p.userId === user.id);
        setProposalCount(userProposals.length);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [user, router]);

  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [discipline, setDiscipline] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [proposal, setProposal] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isEditable, setIsEditable] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const dropdownRef = useRef(null);
  const editableRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    if (editableRef.current && proposal && !isEditable) {
      editableRef.current.innerText = cleanProposalText(proposal);
    }
  }, [proposal, isEditable]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsDropdownOpen(false);
      if (profileRef.current && !profileRef.current.contains(event.target)) setIsProfileOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const disciplinesList = [
    { id: "Biotechnology", label: "Biotechnology & Genomics" },
    { id: "Computer Science", label: "Computer Science & AI" },
    { id: "Quantum Physics", label: "Quantum Physics" },
    { id: "Data Analytics", label: "Data Science & Analytics" }
  ];

  const cleanProposalText = (text) => {
    if (!text) return "";
    return text.replace(/\*\*/g, "").replace(/\*/g, "");
  };

  const exportToPDF = () => {
    const textToExport = editableRef.current ? editableRef.current.innerText : proposal;
    if (!textToExport) return;
    
    const doc = new jsPDF({ orientation: "portrait", unit: "in", format: "letter" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 1.0; 
    const maxLineWidth = pageWidth - (margin * 2);
    
    doc.setFont("Times", "normal");
    doc.setFontSize(12); 
    doc.setTextColor(30, 30, 30);
    
    const sanitizedProposal = textToExport.replace(/[^\x00-\x7F]/g, "");
    const textLines = doc.splitTextToSize(sanitizedProposal, maxLineWidth);
    
    let cursorY = 1.0; 
    const pageHeight = doc.internal.pageSize.getHeight();
    const lineSpacing = 0.28; 
    
    textLines.forEach((line) => {
      if (cursorY > pageHeight - 1.0) { doc.addPage(); cursorY = 1.0; }
      doc.text(line, margin, cursorY);
      cursorY += lineSpacing;
    });

    const safeName = (title || "Proposal").replace(/\s+/g, "_");
    doc.save(`Academic_Proposal_${safeName}.pdf`);
  };

  const saveToArchive = () => {
    if (!proposal) return;
    const textToSave = editableRef.current ? editableRef.current.innerText : proposal;
    const wordCount = textToSave.trim().split(/\s+/).length;
    
    const existingProposals = JSON.parse(localStorage.getItem("savedProposals") || "[]");
    
    const newProposal = {
      id: `PRP-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: user.id,
      title: title || "Untitled Document",
      discipline: disciplinesList.find(d => d.id === discipline)?.label || "General",
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: "Saved",
      words: wordCount,
      content: textToSave
    };

    existingProposals.push(newProposal);
    localStorage.setItem("savedProposals", JSON.stringify(existingProposals));
    setProposalCount(prev => prev + 1);
    alert("Proposal securely saved to your archive!");
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!title.trim() || !topic.trim() || !discipline) return;
    setIsGenerating(true);
    setIsEditable(false); 
    setProposal(""); 

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate",
          clientName: user?.name || "Guest",
          projectScope: `Title: ${title} // Discipline: ${discipline} // Core Parameters: ${topic}`,
          layoutType: "classic",
          styleModifier: "premium"
        }),
      });
      if (!response.ok) throw new Error("Generation pipeline failed");
      const data = await response.json();
      setProposal(data.proposal);
    } catch (err) {
      console.error(err);
      alert("Error compiling proposal. Verify server logs.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSignOut = () => {
    logout();
    router.push("/login");
  };

  if (!user) return <div className="h-screen w-screen bg-[#f8fafc]"></div>;

  return (
    <div className="h-screen w-screen flex flex-col bg-[#f8fafc] overflow-hidden text-[#1e293b]">
      
      {/* HEADER NAVIGATION STRIP */}
      <header className="w-full h-20 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 z-30 shadow-sm relative">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-[#f59e0b] flex items-center justify-center text-white text-sm shadow-sm"><i className="fa-solid fa-file-invoice"></i></div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-slate-900 leading-tight">DealDraft.ai</h1>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mt-0.5">Academic Proposal Engine</span>
          </div>
        </div>

        <div className="relative" ref={profileRef}>
          <button onClick={() => setIsProfileOpen(!isProfileOpen)} className={`flex items-center gap-3 bg-slate-50 border rounded-xl p-2 pr-4 shadow-inner transition-all hover:bg-slate-100/80 hover:border-slate-300 text-left group cursor-pointer ${isProfileOpen ? "border-slate-400 bg-white ring-2 ring-slate-200/60" : "border-slate-200"}`}>
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-amber-500 to-amber-400 flex items-center justify-center text-white font-sans text-xs font-black shadow-sm select-none group-hover:scale-[1.02] transition-transform">
              {user.name ? user.name.substring(0, 2).toUpperCase() : "KA"}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black text-slate-800 tracking-tight">{user.name}</span>
                <span className="text-[9px] px-1.5 py-0.2 bg-amber-100 text-amber-800 font-bold rounded uppercase">{user.id}</span>
              </div>
              <div className="text-[10px] font-medium text-slate-400 font-mono tracking-tight flex items-center gap-1 mt-0.5">
                <i className="fa-solid fa-graduation-cap text-[9px] text-slate-300"></i> <span>CUST | Dept. of AI</span>
                <svg className={`w-3 h-3 text-slate-400/80 transition-transform duration-200 ease-out origin-center ml-0.5 ${isProfileOpen ? "transform rotate-180 text-slate-600" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-2 border-b border-slate-100 select-none">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono"> Connected Session</p>
                <p className="text-xs font-bold text-slate-700 mt-0.5">{user.email}</p>
              </div>
              <button type="button" onClick={() => { router.push("/profile"); setIsProfileOpen(false); }} className="w-full px-4 py-2 text-left text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 flex items-center gap-2.5 transition-all">
                <i className="fa-regular fa-user text-slate-400 text-sm w-4 text-center"></i> My Profile
              </button>
              <button type="button" onClick={() => { router.push("/proposals"); setIsProfileOpen(false); }} className="w-full px-4 py-2 text-left text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 flex items-center justify-between transition-all">
                <span className="flex items-center gap-2.5"><i className="fa-regular fa-folder text-slate-400 text-sm w-4 text-center"></i> Saved Proposals</span>
                <span className="bg-slate-100 text-slate-500 font-mono text-[9px] px-1.5 py-0.5 rounded-md font-bold">{proposalCount}</span>
              </button>
              <div className="border-t border-slate-100 my-1"></div>
              <button type="button" onClick={handleSignOut} className="w-full px-4 py-2 text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition-all cursor-pointer">
                <i className="fa-solid fa-right-from-bracket text-rose-400 text-sm w-4 text-center"></i> Sign Out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* CORE WORKSPACE STAGE */}
      <div className="flex-1 w-full flex min-h-0 overflow-hidden relative z-10">
        
        {/* LEFT COLUMN */}
        <aside className="w-[360px] border-r border-slate-200 bg-white p-6 flex flex-col gap-6 shrink-0 h-full overflow-y-auto custom-scrollbar">
          <div className="space-y-0.5">
            <h2 className="text-sm font-bold text-slate-900 tracking-tight">Configuration</h2>
            <p className="text-xs text-slate-400 font-medium">Set up your proposal parameters</p>
          </div>
          <form onSubmit={handleGenerate} className="flex-1 flex flex-col gap-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Proposal Title</label>
              <input type="text" required disabled={isGenerating} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Novel Approaches..." className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white transition-all shadow-inner" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Research Topic</label>
              <textarea required disabled={isGenerating} value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Describe your research focus..." rows={5} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white transition-all resize-none shadow-inner" />
            </div>
            <div className="space-y-1.5 relative" ref={dropdownRef}>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Discipline</label>
              <button type="button" disabled={isGenerating} onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-left flex items-center justify-between shadow-inner">
                <span className={discipline ? "text-slate-800" : "text-slate-400"}>{discipline ? disciplinesList.find(d => d.id === discipline)?.label : "Select discipline"}</span>
                <i className={`fa-solid fa-chevron-down text-[10px] text-slate-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}></i>
              </button>
              {isDropdownOpen && (
                <div className="absolute bottom-full left-0 right-0 mb-1 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1">
                  {disciplinesList.map((item) => (
                    <button key={item.id} type="button" onClick={() => { setDiscipline(item.id); setIsDropdownOpen(false); }} className={`w-full px-4 py-2 text-left text-xs font-semibold transition-all ${discipline === item.id ? "bg-slate-100 text-slate-900 font-bold" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}>{item.label}</button>
                  ))}
                </div>
              )}
            </div>
            <button type="submit" disabled={isGenerating || !title.trim() || !topic.trim() || !discipline} className="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 mt-auto">
              {isGenerating ? <><div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /><span>Compiling...</span></> : <><i className="fa-solid fa-wand-magic-sparkles text-xs"></i><span>Generate Proposal</span></>}
            </button>
          </form>
        </aside>

        {/* RIGHT COLUMN */}
        <main className="flex-1 h-full bg-[#f0f4f8] p-6 md:p-10 overflow-y-auto custom-scrollbar flex flex-col items-center justify-center relative">
          
          {proposal && (
            <div className="w-full max-w-[800px] flex items-center justify-between shrink-0 mb-4 animate-fade-in">
              <button type="button" onClick={() => setIsEditable(!isEditable)} className={`text-xs h-9 px-4 rounded-xl font-bold transition-all shadow-md flex items-center gap-2 border ${isEditable ? "bg-amber-500 border-amber-600 text-white hover:bg-amber-600" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"}`}>
                <i className={`fa-solid ${isEditable ? "fa-lock-open text-white" : "fa-pen text-slate-400"}`}></i><span>{isEditable ? "Lock & Read Mode" : "Inline Edit Canvas"}</span>
              </button>

              <div className="flex items-center gap-2">
                <button onClick={saveToArchive} className="text-xs h-9 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold transition-all shadow-md flex items-center gap-2">
                  <i className="fa-regular fa-floppy-disk text-slate-400"></i> Save to Archive
                </button>
                <button onClick={exportToPDF} className="text-xs h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-all shadow-md flex items-center gap-2">
                  <i className="fa-solid fa-file-pdf"></i> Download PDF
                </button>
              </div>
            </div>
          )}

          <div className={`w-full max-w-[800px] bg-white rounded-2xl text-slate-800 transition-all duration-300 relative flex flex-col items-center justify-center ${proposal ? "h-auto min-h-[1100px] p-12 md:p-20 font-['Times_New_Roman',_serif] text-[12pt] tracking-normal leading-loose border border-slate-200 shadow-xl" : "h-[360px] p-8 font-sans border-2 border-dashed border-amber-300 bg-amber-50/30 shadow-lg shadow-amber-500/[0.05]"}`}>
            <article 
              ref={editableRef}
              contentEditable={isEditable}
              suppressContentEditableWarning
              onInput={(e) => setProposal(e.currentTarget.innerText)}
              className={`w-full max-w-[800px] whitespace-pre-wrap text-justify space-y-6 focus:outline-none transition-all duration-200 ${proposal ? "block animate-fade-in" : "hidden"} ${isEditable ? "bg-amber-50/40 p-4 rounded-xl ring-1 ring-amber-200 select-text" : "p-0 bg-transparent select-text"}`}
            >
              {cleanProposalText(proposal)}
            </article>

            {!proposal && (
              <div className="flex flex-col items-center justify-center text-center select-none animate-fade-in">
                {isGenerating ? (
                  <><div className="w-6 h-6 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mb-3" /><p className="text-xs font-mono font-bold text-amber-600 uppercase tracking-widest">Building Layout Text Matrices...</p></>
                ) : (
                  <><div className="h-14 w-14 bg-white border border-amber-100 rounded-2xl flex items-center justify-center text-[#f59e0b] mb-4 shadow-sm"><i className="fa-regular fa-file-lines text-xl"></i></div><h3 className="text-sm font-bold text-slate-800 tracking-tight">Your proposal will appear here</h3><p className="text-xs text-amber-700/70 font-medium mt-1">Configure and generate to begin text tracking</p></>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}