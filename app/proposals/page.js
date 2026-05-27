"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { jsPDF } from "jspdf";

export default function ProposalsPage() {
  const router = useRouter();
  const { user } = useAuth();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [proposalsList, setProposalsList] = useState([]);
  const [viewingProposal, setViewingProposal] = useState(null);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    } else {
      const allSaved = JSON.parse(localStorage.getItem("savedProposals") || "[]");
      setProposalsList(allSaved.filter(p => p.userId === user.id));
    }
  }, [user, router]);

  const filteredProposals = proposalsList.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.discipline.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDownload = (proposal) => {
    if (!proposal || !proposal.content) return;
    
    const doc = new jsPDF({ orientation: "portrait", unit: "in", format: "letter" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 1.0; 
    const maxLineWidth = pageWidth - (margin * 2);
    
    doc.setFont("Times", "normal");
    doc.setFontSize(12); 
    doc.setTextColor(30, 30, 30);
    
    const sanitizedProposal = proposal.content.replace(/[^\x00-\x7F]/g, "");
    const textLines = doc.splitTextToSize(sanitizedProposal, maxLineWidth);
    
    let cursorY = 1.0; 
    const pageHeight = doc.internal.pageSize.getHeight();
    const lineSpacing = 0.28; 
    
    textLines.forEach((line) => {
      if (cursorY > pageHeight - 1.0) { doc.addPage(); cursorY = 1.0; }
      doc.text(line, margin, cursorY);
      cursorY += lineSpacing;
    });

    const safeName = (proposal.title || "Proposal").replace(/\s+/g, "_");
    doc.save(`Academic_Proposal_${safeName}.pdf`);
  };

  if (!user) return <div className="min-h-screen w-screen bg-[#f0f4f8]"></div>;

  return (
    <div className="min-h-screen w-screen bg-[#f0f4f8] font-sans text-slate-800 overflow-hidden flex flex-col relative">
      
      {/* FULL SCREEN READING OVERLAY MODAL */}
      {viewingProposal && (
        <div className="absolute inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200">
           <div className="bg-white rounded-2xl w-full max-w-4xl h-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl scale-in-center border border-slate-200/50">
              
              <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 shrink-0">
                 <div>
                    <h3 className="text-sm font-black text-slate-900 tracking-tight">{viewingProposal.title}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1"><i className="fa-solid fa-microscope text-slate-300 mr-1"></i> {viewingProposal.discipline}</p>
                 </div>
                 <div className="flex items-center gap-3">
                   <button onClick={() => handleDownload(viewingProposal)} className="h-8 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2">
                      <i className="fa-solid fa-download"></i> PDF
                   </button>
                   <button onClick={() => setViewingProposal(null)} className="h-8 w-8 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200 transition-all flex items-center justify-center shadow-sm">
                      <i className="fa-solid fa-xmark text-sm"></i>
                   </button>
                 </div>
              </div>

              <div className="flex-1 overflow-y-auto p-8 md:p-14 bg-slate-100 custom-scrollbar flex justify-center">
                 <div className="w-full max-w-[800px] bg-white rounded-xl shadow-md p-10 md:p-16 border border-slate-200 font-['Times_New_Roman',_serif] text-[12pt] tracking-normal leading-loose text-slate-900 whitespace-pre-wrap text-justify">
                    {viewingProposal.content}
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* NAVIGATION BAR */}
      <header className="w-full h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 z-50">
        <button onClick={() => router.push("/")} className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"><i className="fa-solid fa-arrow-left"></i>Back to Workspace</button>
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-[#f59e0b] flex items-center justify-center text-white text-xs shadow-sm"><i className="fa-solid fa-file-invoice"></i></div>
          <h1 className="text-sm font-black tracking-tight text-slate-900">DealDraft.ai</h1>
        </div>
      </header>

      {/* MAIN DASHBOARD */}
      <main className="flex-1 overflow-y-auto w-full p-6 md:p-10 custom-scrollbar animate-fade-in">
        <div className="max-w-5xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Saved Proposals</h2>
              <p className="text-xs font-medium text-slate-500 mt-1">Manage, read, and export your previously generated academic documents.</p>
            </div>
            
            <div className="relative w-full md:w-72">
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-xs"></i>
              <input type="text" placeholder="Search by title or discipline..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-slate-400 transition-all shadow-sm" />
            </div>
          </div>

          {filteredProposals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pb-10">
              {filteredProposals.map((proposal) => (
                <div key={proposal.id} className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md hover:border-slate-300 transition-all group flex flex-col h-full">
                  
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md border bg-indigo-50 text-indigo-600 border-indigo-200">{proposal.status}</span>
                    <span className="text-[10px] font-bold text-slate-400 font-mono">{proposal.id}</span>
                  </div>

                  <h3 className="text-sm font-black text-slate-900 leading-snug mb-2 group-hover:text-indigo-600 transition-colors">{proposal.title}</h3>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-1.5"><i className="fa-solid fa-microscope text-slate-400"></i> {proposal.discipline}</div>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between mb-4">
                    <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1.5"><i className="fa-regular fa-calendar"></i> {proposal.date}</span>
                    <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1.5"><i className="fa-solid fa-align-left"></i> {proposal.words} words</span>
                  </div>

                  <div className="flex items-center gap-2 mt-auto">
                    <button onClick={() => setViewingProposal(proposal)} className="flex-1 h-9 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 text-slate-600 text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2">
                      <i className="fa-regular fa-folder-open"></i> Read
                    </button>
                    <button onClick={() => handleDownload(proposal)} className="flex-1 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2">
                      <i className="fa-solid fa-download"></i> PDF
                    </button>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="w-full bg-white border border-slate-200 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center text-center">
              <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mb-4"><i className="fa-solid fa-box-open text-xl"></i></div>
              <h3 className="text-sm font-bold text-slate-700">No proposals found</h3>
              <p className="text-xs text-slate-400 mt-1">Generate a proposal and click "Save to Archive" to see it here.</p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}