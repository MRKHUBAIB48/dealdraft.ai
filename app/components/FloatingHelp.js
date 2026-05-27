"use client";

import { useState, useRef, useEffect } from "react";

const MENU_ITEMS = [
  {
    icon: "fa-regular fa-circle-question",
    label: "How to Use",
    content: `**1. Configure** Navigate to the main workspace, enter your Proposal Title, and select your Discipline.\n\n**2. Generate** Click "Generate Proposal" to create a structured academic document using AI.\n\n**3. Refine** Use the Inline Edit Canvas to manually type, format, or adjust the generated text.\n\n**4. Archive** Click "Save to Archive" to store the current draft in your personal profile database.\n\n**5. Export** Click "Download PDF" to download a print-ready document formatted to academic standards.`,
  },
  {
    icon: "fa-solid fa-shield-halved",
    label: "Terms & Conditions",
    content: `**1. Academic Integrity**\nYou are solely responsible for ensuring that any work complies with your institution's plagiarism guidelines.\n\n**2. Data Storage**\nYour proposals are stored strictly within your browser's Local Storage. Clearing cache removes unsaved data.\n\n**3. AI Limitations**\nThe generative models may occasionally output inaccurate data. Independent factual verification is mandatory.\n\n**4. Availability**\nAs a beta deployment, DealDraft is provided "as is" without guarantees of 100% server uptime.`,
  },
  {
    icon: "fa-regular fa-envelope",
    label: "Contact Support",
    content: "form",
  },
];

export default function FloatingHelp() {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
        setTimeout(() => {
          setActiveItem(null);
          setSuccessMsg(""); 
        }, 300); 
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMsg("Message Sent! Our team will contact you shortly.");
      
      setTimeout(() => {
        setSuccessMsg("");
        setActiveItem(null);
      }, 3000);
    }, 1200);
  };

  return (
    <div ref={ref} className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      
      {open && (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-2xl w-80 overflow-hidden animate-in fade-in zoom-in-95 origin-bottom-right duration-200">
          
          {activeItem ? (
            <div className="flex flex-col h-full animate-in slide-in-from-right-4 duration-200">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-white shrink-0">
                <span className="text-[15px] font-bold text-slate-800">{activeItem.label}</span>
                <button
                  onClick={() => {
                    setActiveItem(null);
                    setSuccessMsg("");
                  }}
                  className="text-slate-400 hover:text-slate-700 transition-colors"
                >
                  <i className="fa-solid fa-xmark text-lg"></i>
                </button>
              </div>
              
              {activeItem.content === "form" ? (
                <div className="p-5 max-h-[380px] overflow-y-auto custom-scrollbar">
                  {successMsg ? (
                     <div className="bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-lg p-4 text-sm font-bold text-center animate-in fade-in flex flex-col items-center justify-center h-[200px]">
                        <i className="fa-solid fa-circle-check text-3xl mb-3"></i>
                        {successMsg}
                     </div>
                  ) : (
                    <form onSubmit={handleSupportSubmit} className="flex flex-col gap-4">
                      <p className="text-[13px] text-slate-500 leading-relaxed">
                        Need help or want to request a feature? Send a message directly to the DealDraft engineering team.
                      </p>
                      
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Your Email</label>
                        <input type="email" required placeholder="name@university.edu" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:border-slate-400 transition-all shadow-inner" />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Description</label>
                        <textarea required placeholder="How can we help you today?" rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:border-slate-400 resize-none transition-all shadow-inner"></textarea>
                      </div>
                      
                      <button type="submit" disabled={isSubmitting} className="w-full h-11 mt-2 bg-slate-900 hover:bg-slate-800 text-white text-[12px] font-bold uppercase tracking-wider rounded-lg flex items-center justify-center transition-all shadow-md">
                        {isSubmitting ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Send Message"}
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <div className="p-5 max-h-[380px] overflow-y-auto custom-scrollbar text-[13px] text-slate-500 leading-relaxed whitespace-pre-line">
                  {activeItem.content.split(/\*\*(.*?)\*\*/g).map((part, i) =>
                    i % 2 === 1 ? (
                      <strong key={i} className="text-slate-800 font-bold">{part}</strong>
                    ) : (
                      part
                    )
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col">
              <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
                <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">Support Center</p>
              </div>
              <ul className="py-2 bg-white">
                {MENU_ITEMS.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => setActiveItem(item)}
                      className="w-full flex items-center gap-3 px-5 py-3.5 text-[14px] font-medium hover:bg-slate-50 transition-colors text-left text-slate-600 hover:text-slate-900"
                    >
                      <i className={`${item.icon} w-5 text-center text-slate-400 text-lg flex-shrink-0`}></i>
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <button
        onClick={() => { 
          if (open) {
            setOpen(false);
            setTimeout(() => {
              setActiveItem(null);
              setSuccessMsg("");
            }, 300);
          } else {
            setOpen(true);
          }
        }}
        className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105 active:scale-95 ${
          open
            ? "bg-slate-800 text-white rotate-90"
            : "bg-slate-900 text-white"
        }`}
      >
        <i className={`fa-solid ${open ? "fa-xmark" : "fa-question"} text-xl transition-transform duration-300`}></i>
      </button>
      
    </div>
  );
}