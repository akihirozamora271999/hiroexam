import React from "react";

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center space-x-2 bg-[#050814] p-6 rounded-lg">
      {}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-6 py-2 text-sm font-medium text-gray-400 border border-gray-800 rounded-full hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        Previous
      </button>

      {}
      <div className="flex items-center space-x-2">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-semibold transition-all duration-300
              ${
                currentPage === page
                  ? "bg-[#ff3131] text-white shadow-[0_0_15px_rgba(255,49,49,0.8)] scale-110"
                  : "text-white border border-gray-800 hover:border-[#ff3131]/50 hover:bg-gray-800"
              }`}
          >
            {page}
          </button>
        ))}
      </div>

      {}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-6 py-2 text-sm font-medium text-white border border-gray-800 rounded-full hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
