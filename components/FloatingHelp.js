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
        setTimeout(() => { setActiveItem(null); setSuccessMsg(""); }, 300);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.target);
    const newTicket = {
      id: Date.now(),
      type: "contact",
      email: formData.get("email"),
      message: formData.get("message"),
      date: new Date().toLocaleDateString(),
      status: "pending"
    };

    setTimeout(() => {
      const existing = JSON.parse(localStorage.getItem("dealDraft_support") || "[]");
      localStorage.setItem("dealDraft_support", JSON.stringify([newTicket, ...existing]));
      setIsSubmitting(false);
      setSuccessMsg("Message Sent!");
      e.target.reset();
      setTimeout(() => { setSuccessMsg(""); setActiveItem(null); }, 2000);
    }, 1000);
  };

  return (
    <div ref={ref} className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-80 overflow-hidden animate-in fade-in zoom-in-95 origin-bottom-right duration-200">
          {activeItem ? (
            <div className="flex flex-col h-full animate-in slide-in-from-right-4 duration-200">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <span className="text-[15px] font-bold text-slate-800">{activeItem.label}</span>
                <button onClick={() => setActiveItem(null)}><i className="fa-solid fa-xmark text-lg text-slate-400"></i></button>
              </div>
              <div className="p-5 max-h-[380px] overflow-y-auto">
                {activeItem.content === "form" ? (
                  successMsg ? <div className="text-center font-bold text-emerald-600">{successMsg}</div> :
                  <form onSubmit={handleSupportSubmit} className="flex flex-col gap-4">
                    <input name="email" type="email" required placeholder="Email" className="w-full p-3 bg-slate-50 border rounded-lg text-sm" />
                    <textarea name="message" required placeholder="Description" rows={4} className="w-full p-3 bg-slate-50 border rounded-lg text-sm"></textarea>
                    <button type="submit" className="w-full bg-slate-900 text-white py-2 rounded-lg text-xs font-bold uppercase">{isSubmitting ? "Sending..." : "Send"}</button>
                  </form>
                ) : (
                  <div className="text-[13px] text-slate-600 whitespace-pre-line">
                    {activeItem.content.split(/\*\*(.*?)\*\*/g).map((p, i) => i % 2 === 1 ? <strong key={i}>{p}</strong> : p)}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <ul className="py-2">
              {MENU_ITEMS.map((item) => (
                <li key={item.label}>
                  <button onClick={() => setActiveItem(item)} className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50">
                    <i className={`${item.icon} text-slate-400`}></i> {item.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="w-14 h-14 rounded-full bg-slate-900 text-white shadow-lg"><i className={`fa-solid ${open ? "fa-xmark" : "fa-question"}`}></i></button>
    </div>
  );
}