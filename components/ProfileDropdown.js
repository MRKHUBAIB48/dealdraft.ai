"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();

  // Close dropdown if user clicks anywhere outside of it
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("userLoggedIn");
    router.push("/auth");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Clickable Profile Orb Trigger */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-9 w-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-xs text-white shadow-inner hover:border-purple-500/50 transition-colors focus:outline-none"
      >
        KA
      </button>

      {/* DROPDOWN OPTIONS OVERLAY PANEL */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-800 bg-[#0b0f19] p-1.5 shadow-2xl z-50 animate-fade-in animate-duration-150">
          
          {/* User Account Context Metadata Card */}
          <div className="px-3 py-2.5 border-b border-slate-900 mb-1">
            <p className="text-xs font-bold text-white">Khubaib Amjad</p>
            <p className="text-[10px] text-slate-500 font-medium truncate mt-0.5">founder@klarai.com</p>
          </div>

          {/* Settings / Profile Mock Anchors */}
          <button 
            onClick={() => alert("Profile Settings system panel module coming soon in the next development sprint.")}
            className="w-full flex items-center gap-2 px-3 py-2 text-left text-xs font-medium rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white transition-all"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            My Profile Studio
          </button>

          <button 
            onClick={() => alert("Agency workspace parameters configuration sheet is locked for development.")}
            className="w-full flex items-center gap-2 px-3 py-2 text-left text-xs font-medium rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white transition-all"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Agency Settings
          </button>

          {/* CRITICAL ACTION 3: Secure Session Logout Mechanism */}
          <div className="border-t border-slate-900 mt-1.5 pt-1.5">
            <button 
              onClick={handleSignOut}
              className="w-full flex items-center gap-2 px-3 py-2 text-left text-xs font-bold rounded-lg text-rose-400 hover:bg-rose-500/10 transition-all"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out Session
            </button>
          </div>

        </div>
      )}
    </div>
  );
}