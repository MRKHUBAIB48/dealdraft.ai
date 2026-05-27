"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const router = useRouter();
  const { user, login, logout } = useAuth();
  
  const [isLoading, setIsLoading] = useState(false);
  const [isOtpRequired, setIsOtpRequired] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [proposalCount, setProposalCount] = useState(0);
  
  const [formData, setFormData] = useState({ name: "", email: "" });

  useEffect(() => {
    if (!user) {
      router.push("/login");
    } else {
      setFormData({ name: user.name || "", email: user.email || "" });
      const saved = JSON.parse(localStorage.getItem("savedProposals") || "[]");
      setProposalCount(saved.filter(p => p.userId === user.id).length);
    }
  }, [user, router]);

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    if (formData.name !== user.name) {
      setIsLoading(true);
      setTimeout(() => { setIsLoading(false); setIsOtpRequired(true); }, 800);
    } else {
      commitProfileUpdates();
    }
  };

  const handleOtpVerification = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (otpCode === "243048") {
        setIsOtpRequired(false);
        setOtpCode("");
        commitProfileUpdates();
      } else {
        alert("Invalid security code. Please use 243048");
      }
    }, 1200);
  };

  const commitProfileUpdates = () => {
    setIsLoading(true);
    setTimeout(() => {
      login({ ...user, name: formData.name, email: formData.email });
      setIsLoading(false);
    }, 600);
  };

  const handleSignOut = () => {
    logout();
    router.push("/login");
  };

  if (!user) return <div className="min-h-screen w-screen bg-[#f0f4f8]"></div>;

  return (
    <div className="min-h-screen w-screen bg-[#f0f4f8] font-sans text-slate-800 overflow-x-hidden relative">
      
      {isOtpRequired && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-[400px] p-8 flex flex-col items-center text-center scale-in-center">
            <div className="h-14 w-14 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 mb-5"><i className="fa-solid fa-shield-halved text-2xl"></i></div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Security Verification</h3>
            <p className="text-xs font-medium text-slate-500 mt-2 mb-6 px-4">To update your primary profile identity, please enter the 6 digit authorization code sent to your university email.</p>
            <form onSubmit={handleOtpVerification} className="w-full">
              <input type="text" maxLength={6} required value={otpCode} onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))} placeholder="• • • • • •" className="w-full text-center tracking-[0.5em] text-lg font-black px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-400 transition-all shadow-inner mb-4" />
              <div className="flex gap-3">
                <button type="button" onClick={() => setIsOtpRequired(false)} className="flex-1 h-11 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider transition-all hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={isLoading || otpCode.length < 6} className="flex-1 h-11 rounded-xl bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider transition-all hover:bg-indigo-700 shadow-md flex items-center justify-center disabled:opacity-70">
                  {isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Verify Code"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <header className="w-full h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-50">
        <button onClick={() => router.push("/")} className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"><i className="fa-solid fa-arrow-left"></i>Back to Workspace</button>
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-[#f59e0b] flex items-center justify-center text-white text-xs shadow-sm"><i className="fa-solid fa-file-invoice"></i></div>
          <h1 className="text-sm font-black tracking-tight text-slate-900">DealDraft.ai</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 md:p-10 flex flex-col md:flex-row gap-8 mt-4 animate-fade-in">
        <aside className="w-full md:w-1/3 flex flex-col gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col items-center text-center shadow-sm">
            <div className="h-24 w-24 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-400 flex items-center justify-center text-white text-3xl font-black shadow-lg mb-4">{user.name ? user.name.substring(0, 2).toUpperCase() : "U"}</div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">{user.name}</h2>
            <p className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full mt-2 border border-amber-100 uppercase tracking-widest">{user.id}</p>
            <div className="w-full h-px bg-slate-100 my-6"></div>
            <div className="w-full flex justify-between items-center px-2">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Proposals</span>
                <span className="text-lg font-black text-slate-800 mt-0.5">{proposalCount}</span>
              </div>
              <div className="h-8 w-px bg-slate-200"></div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</span>
                <span className="text-[11px] font-black text-emerald-500 mt-1.5 flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div> Active</span>
              </div>
            </div>
          </div>
          <button onClick={handleSignOut} className="w-full h-11 rounded-xl bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 hover:border-rose-300 text-xs font-bold tracking-wider uppercase transition-all shadow-sm flex items-center justify-center gap-2"><i className="fa-solid fa-right-from-bracket"></i> Sign Out</button>
        </aside>

        <div className="w-full md:w-2/3 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm h-fit">
          <div className="mb-6"><h3 className="text-lg font-black text-slate-900">Personal Information</h3><p className="text-xs font-medium text-slate-400 mt-1">Manage your academic credentials and contact details.</p></div>
          <form onSubmit={handleInitialSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Full Name</label>
                <div className="relative"><i className="fa-regular fa-user absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-xs"></i><input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-slate-400 transition-all shadow-inner" /></div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Registration ID</label>
                <div className="relative"><i className="fa-regular fa-id-card absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-xs"></i><input type="text" value={user.id} disabled className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-500 cursor-not-allowed uppercase" /></div>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">University Email</label>
              <div className="relative"><i className="fa-regular fa-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-xs"></i><input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-slate-400 transition-all shadow-inner" /></div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Institution Department</label>
              <div className="relative"><i className="fa-solid fa-building-columns absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-xs"></i><input type="text" value="Capital University of Science and Technology CUST | Dept. of AI" disabled className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-500 cursor-not-allowed" /></div>
            </div>
            <div className="mt-4 flex justify-end">
              <button type="submit" disabled={isLoading || (formData.name === user.name && formData.email === user.email)} className="h-11 px-8 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2 disabled:opacity-50">
                {isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><i className="fa-solid fa-cloud-arrow-up"></i> Save Changes</>}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}