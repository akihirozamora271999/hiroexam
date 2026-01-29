import React from "react";

export default function Header() {
  return (
    <header className="flex justify-between items-center mb-10">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-zinc-800 border border-red-500/50 flex items-center justify-center text-red-500 font-bold text-xs shadow-[0_0_10px_rgba(239,68,68,0.3)]">
          UG
        </div>
        <div>
          <p className="text-[10px] tracking-[0.3em] text-zinc-400 font-bold uppercase leading-none mb-1">
            Unsplash Gallery
          </p>
          <h2 className="text-white font-semibold text-lg leading-none">
            Hiro Custodio
          </h2>
        </div>
      </div>
      <button className="px-6 py-2 rounded-full border border-zinc-500/50 text-xs font-medium text-gray-300 hover:border-red-500 transition-all bg-zinc-800/30">
        Collections
      </button>
    </header>
  );
}
