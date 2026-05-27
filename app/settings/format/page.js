"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function FormatSettings() {
  const router = useRouter();
  const [settings, setSettings] = useState({ theme: "light", font: "Arial", spacing: "double" });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("proposal_format") || "{}");
    setSettings(prev => ({ ...prev, ...saved }));
  }, []);

  const updateSetting = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    localStorage.setItem("proposal_format", JSON.stringify(newSettings));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-10 font-sans">
      <div className="max-w-xl mx-auto">
        <button onClick={() => router.push("/")} className="text-xs font-bold text-slate-400 mb-6 hover:text-slate-800">← BACK TO WORKSPACE</button>
        <h1 className="text-2xl font-black text-slate-900 mb-8">Format Settings</h1>
        
        <div className="space-y-8 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          {/* Theme */}
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Workspace Theme</label>
            <div className="grid grid-cols-3 gap-3">
              {[{id: "light", label: "LIGHT"}, {id: "dark", label: "DARK"}, {id: "cream", label: "CREAM"}].map(t => (
                <button key={t.id} onClick={() => updateSetting("theme", t.id)} className={`py-3 rounded-lg font-bold text-[10px] border transition-all ${settings.theme === t.id ? "bg-slate-900 text-white border-slate-900" : "bg-slate-50 border-slate-200"}`}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Font & Spacing */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Font Family</label>
              <select value={settings.font} onChange={(e) => updateSetting("font", e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium">
                <option>Arial</option>
                <option>Times New Roman</option>
                <option>Courier New</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Line Spacing</label>
              <select value={settings.spacing} onChange={(e) => updateSetting("spacing", e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium">
                <option value="single">Single (1.0)</option>
                <option value="double">Double (2.0)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}