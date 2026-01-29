import React from "react";

export default function Hero({ IMAGES_PER_PAGE }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
      <div className="lg:col-span-2 bg-[#414958] border border-zinc-500/30 rounded-4xl p-10 flex flex-col justify-center relative overflow-hidden shadow-2xl">
        <p className="text-red-500 text-[10px] tracking-[0.4em] font-black uppercase mb-4">
          Curated Search
        </p>
        <h1 className="text-white text-4xl font-bold mb-4 tracking-tight">
          Find the mood. Build the board.
        </h1>
        <p className="text-zinc-300 text-sm max-w-xl">
          Explore premium imagery with a clean, fintech-inspired experience.
          Search by theme, vibe, or subject and curate the visuals you need..
        </p>
      </div>
      <div className="bg-[#1e2329] border border-zinc-900 rounded-4xl p-8 flex flex-col justify-between shadow-inner">
        <div>
          <p className="text-zinc-500 text-[10px] tracking-[0.3em] font-bold uppercase mb-2">
            Insight
          </p>
          <h3 className="text-red-500 text-3xl font-black drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">
            {IMAGES_PER_PAGE}
          </h3>
        </div>
        <div className="pt-4 border-t border-zinc-800">
          <h4 className="text-white font-semibold text-sm">
            Unsplash rusted provider
          </h4>
        </div>
      </div>
    </div>
  );
}
