"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { jsPDF } from "jspdf";

export default function ResultPage() {
  const [proposal, setProposal] = useState("");
  const [clientName, setClientName] = useState("Student");
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  
  const [previewTheme, setPreviewTheme] = useState("executive"); 
  const [previewFont, setPreviewFont] = useState("arial"); 
  const [selectedLayout, setSelectedLayout] = useState("classic");
  const [executionModifier, setExecutionModifier] = useState("premium");

  const chatEndRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const storedProposal = localStorage.getItem("generatedProposal");
    if (storedProposal) setProposal(storedProposal);
    
    const storedName = localStorage.getItem("lastGeneratedClient");
    if (storedName) setClientName(storedName);
  }, []);

  useEffect(() => {
    if (chatHistory.length > 0) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowExportMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const exportToPDF = () => {
    if (!proposal) return;
    
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "in", 
      format: "letter" 
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 1.0; 
    const maxLineWidth = pageWidth - (margin * 2);
    
    const isTimes = previewFont === "times";
    doc.setFont(isTimes ? "Times" : "Helvetica", "normal");
    doc.setFontSize(isTimes ? 12 : 11); 
    doc.setTextColor(30, 30, 30);
    
    const sanitizedProposal = proposal
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/[^\x00-\x7F]/g, "");
      
    const textLines = doc.splitTextToSize(sanitizedProposal, maxLineWidth);
    
    let cursorY = 1.0; 
    const pageHeight = doc.internal.pageSize.getHeight();
    const lineSpacing = isTimes ? 0.28 : 0.26; 
    
    textLines.forEach((line) => {
      if (cursorY > pageHeight - 1.0) { 
        doc.addPage();
        cursorY = 1.0; 
      }
      doc.text(line, margin, cursorY);
      cursorY += lineSpacing;
    });

    const safeName = (clientName || "Proposal").replace(/\s+/g, "_");
    doc.save(`Qualifying_Exam_Proposal_${safeName}.pdf`);
    setShowExportMenu(false);
    triggerToast("Academic PDF File Downloaded!");
  };

  const cleanProposalText = (text) => {
    if (!text) return "";
    return text.replace(/\*\*/g, "").replace(/\*/g, "");
  };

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

      if (!response.ok) throw new Error("Compilation pipeline fault");

      const data = await response.json();
      setProposal(data.proposal);
      localStorage.setItem("generatedProposal", data.proposal);
      setChatHistory((prev) => [...prev, { role: "system", text: `Academic parameters synced.` }]);
    } catch (err) {
      console.error(err);
      setChatHistory((prev) => [...prev, { role: "system", text: "Error updating document structure." }]);
    } finally {
      setIsUpdating(false);
    }
  };

  const getThemeStyles = () => {
    switch (previewTheme) {
      case "glassmorphic":
        return "bg-slate-900/90 border border-slate-700 text-slate-100 shadow-2xl p-12 md:p-16";
      case "editorial":
        return "bg-[#fbfaf5] border border-[#e5dec9] text-[#22201c] shadow-md p-12 md:p-16";
      case "executive":
      default:
        return "bg-white border border-slate-200 text-slate-800 shadow-xl p-12 md:p-16";
    }
  };

  const getFontFamilyClass = () => {
    switch (previewFont) {
      case "times":
        return "font-['Times_New_Roman',_serif] text-[12pt] tracking-normal leading-loose"; 
      case "arial":
      default:
        return "font-['Arial',_sans-serif] text-[11pt] tracking-normal leading-loose"; 
    }
  };

  return (
    <div className="flex-1 w-full flex flex-col min-h-0 overflow-hidden bg-white">
      
      {/* HEADER UTILITY ACTIONS STRIP */}
      <div className="w-full h-11 border-b border-slate-200 bg-white px-4 flex flex-wrap items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-all">
            ← Edit Form Parameters
          </Link>
        </div>
        
        <div className="flex items-center gap-3" ref={menuRef}>
          <button 
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="text-[11px] h-7 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black tracking-wider uppercase shadow-sm flex items-center gap-1.5 transform active:scale-[0.98] transition-all"
          >
            Export Options <span className="text-[8px]">▼</span>
          </button>

          {showExportMenu && (
            <div className="absolute right-6 top-10 w-52 rounded-xl border border-slate-200 bg-white p-1 shadow-2xl z-50">
              <button onClick={exportToPDF} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-all text-left">
                📄 Download Academic PDF
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CORE WORKSPACE WINDOW CONTROLLER DECK */}
      <div className="flex-1 w-full flex min-h-0 overflow-hidden relative bg-white">
        
        {/* PANEL A: OPTIONS CONFIG AND REFINEMENT CHAT BLOCK (Left Column) */}
        <aside className="w-[360px] border-r border-slate-200 bg-white p-4 flex flex-col gap-4 shrink-0 h-full overflow-hidden">
          
          {/* FORMAT SELECTORS CHIP HOLDER */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-3 shrink-0">
            <span className="text-[10px] font-black font-mono tracking-widest text-slate-400 uppercase block">// Layout Variables</span>
            
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Academic Font Framework</span>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: "arial", label: "Arial 11pt" },
                  { id: "times", label: "Times 12pt" }
                ].map((font) => (
                  <button
                    key={font.id}
                    onClick={() => { setPreviewFont(font.id); triggerToast(`Set context font framework: ${font.label}`); }}
                    className={`px-2 py-1.5 rounded-lg text-xs font-bold border transition-all text-center ${
                      previewFont === font.id 
                        ? "bg-white border-slate-300 text-slate-800 shadow-sm" 
                        : "bg-transparent border-transparent text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    {font.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Canvas Visual Skin</span>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: "executive", label: "Pristine" },
                  { id: "glassmorphic", label: "Dark" },
                  { id: "editorial", label: "Cream" }
                ].map((th) => (
                  <button
                    key={th.id}
                    onClick={() => setPreviewTheme(th.id)}
                    className={`px-1 py-1 rounded-lg text-[11px] font-bold border text-center transition-all truncate ${
                      previewTheme === th.id 
                        ? "bg-white border-slate-300 text-slate-800 shadow-sm" 
                        : "bg-transparent border-transparent text-slate-400 hover:text-slate-500"
                    }`}
                  >
                    {th.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CHAT REFINEMENT CONSOLE */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 flex flex-col flex-1 min-h-0 overflow-hidden shadow-inner">
            <div className="p-3 border-b border-slate-200 flex items-center justify-between shrink-0 bg-white">
              <h3 className="text-[10px] font-black font-mono tracking-widest text-slate-400 uppercase">Context Stream Copilot</h3>
              <span className="text-[8px] font-mono bg-indigo-50 border border-indigo-100 text-indigo-500 px-1.5 py-0.5 rounded font-bold">ACTIVE L-04</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar text-xs min-h-0">
              {chatHistory.length === 0 && (
                <p className="text-slate-400 italic text-center pt-8 max-w-[200px] mx-auto leading-relaxed">Provide data modifications or bibliography edits down below to re-compile text arrays.</p>
              )}
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex max-w-[85%] leading-relaxed ${msg.role === "user" ? "ml-auto justify-end" : "mr-auto justify-start"}`}>
                  <div className={`p-2.5 rounded-xl border ${
                    msg.role === "user" 
                      ? "bg-white border-slate-300 text-slate-800 shadow-sm" 
                      : "bg-slate-200/50 border-transparent text-slate-600"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isUpdating && <div className="text-slate-400 font-mono text-[9px] animate-pulse">RE-COMPILING ACADEMIC PROPOSAL STRUCTURE...</div>}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-2 border-t border-slate-200 bg-white flex gap-2 shrink-0">
              <input
                type="text"
                disabled={isUpdating}
                placeholder="Request canvas edits..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs text-slate-800 placeholder-slate-400 focus:border-slate-300 focus:outline-none font-semibold shadow-inner"
              />
              <button type="submit" disabled={isUpdating || !chatMessage.trim()} className="h-8 px-3 rounded-lg bg-slate-900 text-white text-xs font-bold tracking-wide uppercase hover:bg-slate-800 shrink-0 transition-all">
                Apply
              </button>
            </form>
          </div>
        </aside>

        {/* PANEL B: INDEPENDENT MULTI-PAGE DOCUMENT VIEWPORT AREA (Right Column) */}
        <main className="flex-1 h-full bg-slate-100 p-6 md:p-10 overflow-y-auto custom-scrollbar flex flex-col items-center">
          <div className={`w-full max-w-[800px] h-auto min-h-[1100px] rounded-xl relative overflow-hidden transition-all duration-300 shadow-md ${getThemeStyles()} ${getFontFamilyClass()}`}>
            
            {previewTheme === "executive" && <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500" />}
            
            {proposal ? (
              <article className="max-w-none whitespace-pre-wrap font-normal antialiased space-y-6 text-justify">
                {cleanProposalText(proposal)}
              </article>
            ) : (
              <div className="h-[600px] flex flex-col items-center justify-center text-center p-8 border border-dashed border-slate-300 rounded-2xl bg-slate-50/50">
                <div className="animate-spin h-4 w-4 border-2 border-slate-400 border-t-transparent rounded-full mb-3" />
                <p className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">Awaiting Parameter Build Sync...</p>
              </div>
            )}
          </div>
        </main>

      </div>

      {/* SYSTEM NOTIFICATION FLOATING TOAST BANNER */}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-white border border-slate-200 shadow-2xl rounded-xl p-3 px-6 flex items-center gap-3 transition-all duration-300 z-[200] ${showToast ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10 pointer-events-none'}`}>
        <i className="fa-solid fa-circle-check text-emerald-500 text-base"></i>
        <span className="text-xs font-bold text-slate-700">{toastMsg}</span>
      </div>

    </div>
  );
}