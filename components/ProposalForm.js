"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProposalForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    clientName: "",
    projectName: "",
    budget: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("API Route Failure");

      const data = await response.json();
      localStorage.setItem("generatedProposal", data.proposal);
      router.push("/result");
    } catch (error) {
      console.error(error);
      alert("Pipeline failure. Check server terminal window log details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs font-semibold tracking-wider uppercase text-slate-400">Client / Company Name</label>
          <input
            type="text"
            placeholder="e.g. Acme Corporation"
            value={formData.clientName}
            onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
            className="w-full rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-sm text-white placeholder-slate-600 focus:border-[#a855f7] focus:outline-none focus:ring-1 focus:ring-[#a855f7] transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold tracking-wider uppercase text-slate-400">Estimated Project Budget</label>
          <input
            type="text"
            placeholder="e.g. £5,000"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="w-full rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-sm text-white placeholder-slate-600 focus:border-[#a855f7] focus:outline-none focus:ring-1 focus:ring-[#a855f7] transition-all"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold tracking-wider uppercase text-slate-400">Project Scope & Core Deliverables</label>
        <textarea
          rows={4}
          placeholder="Describe what needs to be delivered..."
          value={formData.projectName}
          onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
          className="w-full rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-sm text-white placeholder-slate-600 focus:border-[#a855f7] focus:outline-none focus:ring-1 focus:ring-[#a855f7] transition-all resize-none"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center font-semibold text-sm h-12 rounded-xl bg-gradient-to-r from-[#a855f7] to-[#2563eb] text-white hover:opacity-90 active:scale-[0.99] transition-all disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-purple-500/20"
      >
        {loading ? (
          <div className="flex items-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Compiling Strategic Architecture...
          </div>
        ) : "Generate Smart Proposal"}
      </button>
    </form>
  );
}