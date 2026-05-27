"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminPortal() {
  const router = useRouter();
  
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState("all"); 
  const [isRefreshing, setIsRefreshing] = useState(false); // NEW: Loading state for refresh

  // NEW: Dedicated function to fetch messages
  const fetchMessages = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const savedMessages = JSON.parse(localStorage.getItem("dealDraft_support") || "[]");
      setMessages(savedMessages);
      setIsRefreshing(false);
    }, 400); // Small delay to show the refresh animation
  };

  useEffect(() => {
    if (isAuthorized) {
      fetchMessages();
    }
  }, [isAuthorized]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "243048") {
      setIsAuthorized(true);
      setError("");
    } else {
      setError("Invalid administrative passcode.");
      setPassword("");
    }
  };

  const handleDelete = (id) => {
    const updated = messages.filter(msg => msg.id !== id);
    setMessages(updated);
    localStorage.setItem("dealDraft_support", JSON.stringify(updated));
  };

  const handleResolve = (id) => {
    const updated = messages.map(msg => 
      msg.id === id ? { ...msg, status: msg.status === "resolved" ? "pending" : "resolved" } : msg
    );
    setMessages(updated);
    localStorage.setItem("dealDraft_support", JSON.stringify(updated));
  };

  const filteredMessages = messages.filter(msg => activeTab === "all" || msg.type === activeTab);

  if (!isAuthorized) {
    return (
      <div className="min-h-screen w-screen bg-[#f0f4f8] flex items-center justify-center p-4 font-sans text-slate-800">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-8 w-full max-w-sm flex flex-col items-center animate-in fade-in zoom-in-95 duration-300">
          <div className="h-16 w-16 bg-slate-900 rounded-full flex items-center justify-center text-white text-2xl shadow-lg mb-4">
            <i className="fa-solid fa-lock"></i>
          </div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Admin Portal</h2>
          <p className="text-xs font-medium text-slate-500 mt-1 mb-6 text-center">Restricted access. Enter security pin to view support tickets.</p>
          
          <form onSubmit={handleLogin} className="w-full">
            {error && <div className="mb-3 text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-2 text-center uppercase tracking-wider">{error}</div>}
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••" 
              className="w-full text-center tracking-[0.5em] text-lg font-black px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-400 transition-all shadow-inner mb-4"
            />
            <button type="submit" className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md">
              Unlock Portal
            </button>
          </form>
          <button onClick={() => router.push("/")} className="mt-4 text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest">
            Return to Workspace
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-screen bg-[#f0f4f8] font-sans text-slate-800 overflow-x-hidden flex flex-col">
      <header className="w-full h-16 bg-slate-900 px-6 flex items-center justify-between sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-amber-500 flex items-center justify-center text-white text-xs"><i className="fa-solid fa-shield-halved"></i></div>
          <h1 className="text-sm font-black tracking-tight text-white">DealDraft Admin <span className="text-slate-400 font-mono text-[10px] ml-2 font-normal">v1.0.0</span></h1>
        </div>
        <button onClick={() => setIsAuthorized(false)} className="text-xs font-bold text-slate-300 hover:text-white transition-colors bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
          <i className="fa-solid fa-right-from-bracket mr-2"></i> Lock System
        </button>
      </header>

      <main className="max-w-6xl w-full mx-auto p-6 md:p-10 animate-fade-in flex-1">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              Support Inbox
              {/* NEW: Refresh Button */}
              <button onClick={fetchMessages} className="h-7 w-7 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-600 transition-all" title="Refresh Inbox">
                <i className={`fa-solid fa-arrows-rotate text-xs ${isRefreshing ? "animate-spin" : ""}`}></i>
              </button>
            </h2>
            <p className="text-xs font-medium text-slate-500 mt-1">Manage incoming user inquiries and bug reports.</p>
          </div>
          
          <div className="flex bg-white rounded-xl border border-slate-200 p-1 shadow-sm">
            <button onClick={() => setActiveTab("all")} className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === "all" ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:text-slate-700"}`}>All Tickets</button>
            <button onClick={() => setActiveTab("contact")} className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === "contact" ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:text-slate-700"}`}>General Support</button>
            <button onClick={() => setActiveTab("report")} className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === "report" ? "bg-rose-50 text-rose-700" : "text-slate-500 hover:text-slate-700"}`}>Bug Reports</button>
          </div>
        </div>

        {filteredMessages.length === 0 ? (
          <div className="w-full bg-white border border-slate-200 border-dashed rounded-2xl p-16 flex flex-col items-center justify-center text-center">
            <div className="h-16 w-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 mb-4 text-2xl"><i className="fa-solid fa-inbox"></i></div>
            <h3 className="text-sm font-bold text-slate-700">Inbox Zero</h3>
            <p className="text-xs text-slate-400 mt-1">No pending messages or bug reports right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredMessages.map((msg) => (
              <div key={msg.id} className={`bg-white border rounded-2xl p-6 shadow-sm transition-all ${msg.status === "resolved" ? "opacity-60 border-slate-200" : msg.type === "report" ? "border-rose-200 ring-1 ring-rose-50" : "border-slate-200"}`}>
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border flex items-center gap-1.5 ${msg.type === "report" ? "bg-rose-50 text-rose-600 border-rose-200" : "bg-indigo-50 text-indigo-600 border-indigo-200"}`}>
                    <i className={`fa-solid ${msg.type === "report" ? "fa-bug" : "fa-envelope"}`}></i> {msg.type === "report" ? "Bug Report" : "Support"}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md">{msg.date}</span>
                </div>
                
                <h4 className="text-sm font-black text-slate-800 mb-1">{msg.email}</h4>
                {msg.category && <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Category: {msg.category}</p>}
                
                <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 whitespace-pre-wrap">{msg.message}</p>
                
                <div className="mt-5 flex gap-2">
                  <button onClick={() => handleResolve(msg.id)} className={`flex-1 h-9 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${msg.status === "resolved" ? "bg-slate-100 text-slate-500 hover:bg-slate-200" : "bg-emerald-50 border border-emerald-200 text-emerald-600 hover:bg-emerald-100"}`}>
                    <i className="fa-solid fa-check"></i> {msg.status === "resolved" ? "Reopen" : "Mark Resolved"}
                  </button>
                  <button onClick={() => handleDelete(msg.id)} className="h-9 w-12 rounded-xl bg-white border border-rose-200 text-rose-500 hover:bg-rose-50 hover:text-rose-700 transition-all flex items-center justify-center">
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}