"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth(); // Get the global login function

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSignIn = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsLoading(true);
    setErrorMsg("");

    setTimeout(() => {
      setIsLoading(false);
      
      // 1. Fetch registered users
      const existingUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");

      // 2. Validate Credentials
      const foundUser = existingUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (foundUser) {
        // 3. Activate Session & Redirect to Dashboard
        login({ name: foundUser.name, id: foundUser.id, email: foundUser.email });
        router.push("/");
      } else {
        // Show error if user not found or password incorrect
        setErrorMsg("Invalid email or password. Please try again.");
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen w-screen bg-[#f0f4f8] flex flex-col md:grid md:grid-cols-2 font-sans select-none antialiased overflow-hidden">
      <div className="flex-1 bg-white md:bg-transparent flex flex-col items-center justify-center p-8 text-center md:border-r md:border-slate-300/40 relative">
        <div className="max-w-sm flex flex-col items-center space-y-4 animate-fade-in">
          <div className="h-14 w-14 rounded-2xl bg-[#f59e0b] flex items-center justify-center text-white text-xl shadow-md"><i className="fa-solid fa-file-invoice"></i></div>
          <div className="space-y-1.5">
            <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">Welcome to DealDraft.ai</h1>
            <p className="text-xs font-semibold text-slate-400 max-w-[280px] mx-auto leading-relaxed">Sign in to access your proposal workspace</p>
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 bg-[#f0f4f8]">
        <div className="w-full max-w-[380px] bg-white rounded-2xl border border-slate-300/80 p-6 md:p-8 shadow-xl shadow-slate-900/[0.03] flex flex-col animate-fade-in">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4 font-mono">Secure Portal Lock</span>
          
          {/* LOGIN FORM */}
          <form onSubmit={handleSignIn} className="w-full flex flex-col gap-4">
            
            {/* Dynamic Error Message */}
            {errorMsg && (
              <div className="w-full bg-rose-50 border border-rose-200 text-rose-600 px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider text-center">
                {errorMsg}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-all shadow-inner" />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Password</label>
              </div>
              <div className="relative flex items-center">
                <input type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-all shadow-inner" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 text-slate-400"><i className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i></button>
              </div>
            </div>
            <button type="submit" disabled={isLoading} className="w-full h-11 rounded-xl bg-[#f59e0b] hover:bg-amber-500 text-white text-xs font-bold uppercase transition-all flex items-center justify-center">{isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <span>Sign In</span>}</button>
          </form>

          <div className="mt-6 text-xs font-semibold text-slate-400 text-center">
            Don't have an account? <button type="button" onClick={() => router.push("/signup")} className="text-[#f59e0b] font-bold">Sign up</button>
          </div>
        </div>
      </div>
    </div>
  );
}