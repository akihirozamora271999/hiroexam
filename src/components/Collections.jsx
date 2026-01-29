import React from "react";

export default function Collections({ collections, setQuery, handleSearch }) {
  return (
    <div className="bg-[#2b313a] border border-zinc-600/30 rounded-[1.5rem] p-6 mb-20">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <p className="text-red-500 text-[9px] tracking-[0.3em] font-black uppercase mb-1">
            Collections
          </p>
          <h2 className="text-white text-xl font-semibold">Quick Boards</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {collections.map((item, idx) => (
          <div
            key={idx}
            onClick={() => {
              setQuery(item.keyword);
              handleSearch(1, item.keyword);
              window.scrollTo({ top: 400, behavior: "smooth" });
            }}
            className="group cursor-pointer"
          >
            <div className="h-32 bg-[#3d4450] border border-zinc-600 p-4 rounded-xl flex flex-col justify-between hover:border-red-500 transition-all shadow-md">
              <div>
                <h3 className="text-white text-sm font-bold group-hover:text-red-400 transition-colors truncate">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-[10px] leading-tight mt-1 line-clamp-2">
                  {item.desc}
                </p>
              </div>
              <p className="text-red-500/60 text-[9px] font-black uppercase tracking-tighter">
                {item.keyword}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
