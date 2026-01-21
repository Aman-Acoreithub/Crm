"use client";

import { Bell, UserCircle, Search } from "lucide-react";

export default function Header() {
  return (
    <header className={"mx-6 mt-6 rounded-xl px-6 py-3 flex items-center justify-between bg-white/5 backdrop-blur-3xl border border-white/10 shadow-lg opacity-95"}>
      
      {/* Search */}
      <div className="relative w-full max-w-md group">
        <Search
          size={16}
          className={"absolute left-3 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-cyan-400 transition"}
        />
        <input
          placeholder="Search..."
          className={"w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-cyan-500/50 focus:bg-white/10"}    
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 ml-6">
        <button className="p-2 rounded-lg hover:bg-white/10 transition">
          <Bell size={18} className="text-white/60 hover:text-cyan-300" />
        </button>
        <button className="p-2 rounded-lg hover:bg-white/10 transition">
          <UserCircle size={22} className="text-white/60 hover:text-cyan-300" />
        </button>
      </div>
    </header>
  );
}
