"use client";

import { useEffect, useState } from "react";
import { Bell, Menu, Search, TrendingUp } from "lucide-react";
import { apiFetch } from "@/lib/api";

export default function Header() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const data = await apiFetch("/profile");
        setUserData(data.user);
      } catch (error) {
        console.error("Profile fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  return (
    <header className="h-18 bg-[#08090b]/90 backdrop-blur-xl border-b border-white/10 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3 min-w-0">
        <button className="lg:hidden p-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors" type="button">
          <Menu size={20} />
        </button>
        <div className="lg:hidden flex items-center gap-2 min-w-0">
          <span className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center shrink-0">
            <TrendingUp size={18} />
          </span>
          <h1 className="text-sm font-black truncate">SIP Tracker</h1>
        </div>
        <div className="hidden md:flex items-center relative group w-80 lg:w-96">
          <Search className="absolute left-3 text-gray-500 group-focus-within:text-sky-400 transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search investments, funds..."
            className="w-full bg-white/[0.04] border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-sm text-gray-200 outline-none focus:border-sky-400/50 focus:ring-4 focus:ring-sky-400/10 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button className="relative p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors" type="button">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-400 rounded-full border-2 border-[#08090b]" />
        </button>

        <div className="h-8 w-px bg-white/10 hidden sm:block" />

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            {loading ? (
              <div className="space-y-2">
                <div className="h-3 w-24 bg-white/10 rounded animate-pulse" />
                <div className="h-2 w-28 bg-white/5 rounded animate-pulse" />
              </div>
            ) : (
              <>
                <p className="text-sm font-bold text-white leading-none mb-1">
                  {userData?.first_name || "Investor"} {userData?.last_name || ""}
                </p>
                <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-widest">
                  Investor Account
                </p>
              </>
            )}
          </div>

          <div className="relative">
            {loading ? (
              <div className="w-10 h-10 rounded-lg bg-white/10 animate-pulse" />
            ) : (
              <div className="w-10 h-10 rounded-lg bg-sky-500/15 border border-sky-400/20 flex items-center justify-center text-sky-200 font-black">
                {userData?.first_name?.charAt(0) || "I"}
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-[3px] border-[#08090b] rounded-full" />
          </div>
        </div>
      </div>
    </header>
  );
}
