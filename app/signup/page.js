"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  
  const [fullName, setFullName] = useState("");
  const [registrationId, setRegistrationId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !registrationId.trim() || !email || !password) return;

    setIsLoading(true);

    // 1. Fetch existing users from "Database" (localStorage)
    const existingUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");

    // 2. Check if email is already used
    if (existingUsers.some((u) => u.email === email)) {
      alert("This email is already registered. Please sign in.");
      setIsLoading(false);
      return;
    }

    // 3. Save new user to the database
    const newUser = { name: fullName, id: registrationId, email: email, password: password };
    existingUsers.push(newUser);
    localStorage.setItem("registeredUsers", JSON.stringify(existingUsers));

    // 4. Redirect to login
    setTimeout(() => {
      setIsLoading(false);
      router.push("/login");
    }, 1000);
  };

  return (
    <div className="min-h-screen w-screen bg-[#f0f4f8] flex flex-col md:grid md:grid-cols-2 font-sans select-none antialiased overflow-hidden">
      <div className="flex-1 bg-white md:bg-transparent flex flex-col items-center justify-center p-8 text-center md:border-r md:border-slate-300/40 relative">
        <div className="max-w-sm flex flex-col items-center space-y-4 animate-fade-in">
          <div className="h-14 w-14 rounded-2xl bg-[#f59e0b] flex items-center justify-center text-white text-xl shadow-md"><i className="fa-solid fa-file-invoice"></i></div>
          <div className="space-y-1.5">
            <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">Join DealDraft.ai</h1>
            <p className="text-xs font-semibold text-slate-400 max-w-[280px] mx-auto leading-relaxed">Create an account to initialize your academic proposal generation cockpit</p>
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 bg-[#f0f4f8] overflow-y-auto">
        <div className="w-full max-w-[400px] bg-white rounded-2xl border border-slate-300/80 p-6 md:p-8 shadow-xl shadow-slate-900/[0.03] flex flex-col my-auto animate-fade-in">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4 font-mono">// Register Student Credentials</span>
          
          {/* REGISTRATION FORM */}
          <form onSubmit={handleSignup} className="w-full flex flex-col gap-3.5">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Full Name</label>
              <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g. Khubaib Amjad" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-all shadow-inner" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Registration ID</label>
              <input type="text" required value={registrationId} onChange={(e) => setRegistrationId(e.target.value)} placeholder="e.g. BAI243048" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-all shadow-inner" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">University Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="yourid@cust.edu.pk" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-all shadow-inner" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Create Password</label>
              <div className="relative flex items-center">
                <input type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-all shadow-inner" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 text-slate-400"><i className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i></button>
              </div>
            </div>
            <button type="submit" disabled={isLoading} className="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase transition-all flex items-center justify-center mt-3">{isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <span>Register Account</span>}</button>
          </form>

          <div className="mt-6 text-xs font-semibold text-slate-400 text-center">
            Already have an account? <button type="button" onClick={() => router.push("/login")} className="text-[#f59e0b] font-bold">Sign In</button>
          </div>
        </div>
      </div>
    </div>
  );
}