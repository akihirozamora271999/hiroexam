import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchPanel from "./components/SearchPanel";
import ImageGrid from "./components/ImageGrid";
import Collections from "./components/Collections";
import Pagination from "./components/Pagination";

function App() {
  const API_URL = "https://api.unsplash.com/search/photos";
  const IMAGES_PER_PAGE = 24;

  const [query, setQuery] = useState("Unsplash");
  const [images, setImages] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const calculatedPages = Math.ceil(totalResults / IMAGES_PER_PAGE);
  const totalPages = Math.min(calculatedPages, 5);

  const categories = [
    "Student & School",
    "Technology",
    "Architecture",
    "Nature",
    "Food",
    "Travel",
    "Minimal",
    "Fitness",
  ];

  const collections = [
    {
      title: "Calm Study",
      desc: "Focus-friendly desks, books, and soft light.",
      keyword: "STUDY DESK MINIMAL",
    },
    {
      title: "Smart Work",
      desc: "Modern tech, product shots, and sleek setups.",
      keyword: "TECHNOLOGY WORKSPACE",
    },
    {
      title: "Urban Lines",
      desc: "Clean architecture with sharp geometry.",
      keyword: "MODERN ARCHITECTURE FACADE",
    },
    {
      title: "Green Escape",
      desc: "Nature scenes to reset the mood.",
      keyword: "FOREST LANDSCAPE",
    },
  ];

  const inputRef = useRef(null);

  useEffect(() => {
    handleSearch();
  }, []);

  const handleSearch = async (page = 1, searchQuery = query) => {
    if (!searchQuery) return;
    setLoading(true);
    setCurrentPage(page);
    try {
      const { data } = await axios.get(
        `${API_URL}?query=${searchQuery}&page=${page}&per_page=${IMAGES_PER_PAGE}`,
        {
          headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_KEY}`,
          },
        },
      );
      setImages(data.results);
      setTotalResults(data.total);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Error fetching images:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050814] text-gray-200 p-6 md:p-12 font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        <Header />
        <Hero IMAGES_PER_PAGE={IMAGES_PER_PAGE} />
        <SearchPanel
          query={query}
          setQuery={setQuery}
          handleSearch={handleSearch}
          inputRef={inputRef}
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <ImageGrid images={images} loading={loading} />

        {}
        <div className="flex flex-col items-center space-y-10 pt-10">
          {}
          <div className="w-full bg-[#0a0f1d] p-10 rounded-[40px] border border-gray-800/40 shadow-2xl relative">
            <div className="hidden md:block absolute top-8 right-10 text-[11px] text-gray-500 font-medium opacity-80">
              Click a card to search instantly.
            </div>

            <div className="mb-8">
              {}
              <span className="text-[#ff3131] text-[10px] font-bold tracking-[0.2em] uppercase drop-shadow-[0_0_8px_rgba(255,49,49,0.4)]">
                Collections
              </span>
              <h2 className="text-2xl font-semibold text-white mt-1">
                Curated starting points
              </h2>
            </div>

            <Collections
              collections={collections}
              setQuery={setQuery}
              handleSearch={handleSearch}
            />
          </div>

          {}
          {!loading && images.length > 0 && (
            <div className="pb-10">
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={(page) => handleSearch(page, query)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
