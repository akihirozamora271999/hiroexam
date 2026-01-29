import React from "react";

export default function SearchPanel({
  query,
  setQuery,
  handleSearch,
  inputRef,
  categories,
  activeCategory,
  setActiveCategory,
}) {
  return (
    <div className="bg-[#3d4450] border border-zinc-500/30 rounded-4xl p-8 shadow-2xl mb-12">
      <div className="flex gap-4 items-center mb-6">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch(1)}
          className="flex-1 bg-[#2b313a] border border-zinc-600 rounded-2xl px-6 py-3 text-white outline-none focus:border-red-500 transition-all"
          placeholder="Search images..."
        />
        <button
          onClick={() => handleSearch(1)}
          className="bg-red-600 hover:bg-red-500 text-white font-black px-8 py-3 rounded-2xl transition-all text-sm shadow-[0_5px_15px_rgba(239,68,68,0.3)]"
        >
          SEARCH
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setQuery(cat);
              handleSearch(1);
            }}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold border transition-all ${
              activeCategory === cat
                ? "bg-red-600 border-red-600 text-white"
                : "bg-zinc-800/50 border-zinc-600 text-zinc-400 hover:text-red-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
