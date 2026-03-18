import React, { useState, useEffect, useRef } from "react";
import { Search, X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { tmdbService } from "@/src/services/tmdb";
import { useNavigate } from "react-router-dom";
import { cn } from "@/src/lib/utils";

interface SearchResult {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string;
  profile_path?: string;
  media_type: "movie" | "tv" | "person";
}

export const ExpandingSearchDock = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Handle outside click to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsExpanded(false);
        setResults([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Debounced search
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const delay = setTimeout(async () => {
      setIsLoading(true);
      try {
        const data = await tmdbService.multiSearch(query);
        setResults(data.slice(0, 6)); // Limit to 6 results for the dropdown
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsLoading(false);
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [query]);

  const handleResultClick = (result: SearchResult) => {
    navigate(`/detail/${result.media_type}/${result.id}`);
    setIsExpanded(false);
    setQuery("");
    setResults([]);
  };

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
    if (!isExpanded) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setResults([]);
    }
  };

  return (
    <div 
      ref={containerRef}
      className={cn(
        "fixed top-6 z-[60] flex items-center transition-all duration-500",
        isExpanded 
          ? "left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0" 
          : "right-6"
      )}
    >
      <motion.div
        initial={false}
        animate={{ 
          width: isExpanded ? "min(90vw, 400px)" : "48px",
          height: "48px"
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={cn(
          "relative flex items-center bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full shadow-2xl overflow-hidden",
          isExpanded ? "px-4" : "justify-center"
        )}
      >
        <button
          onClick={handleToggle}
          className="flex-shrink-0 text-white/60 hover:text-white transition-colors"
        >
          {isExpanded ? <X size={20} /> : <Search size={20} />}
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.input
              ref={inputRef}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies, shows, people..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/40 ml-3 text-sm font-medium"
            />
          )}
        </AnimatePresence>

        {isLoading && isExpanded && (
          <Loader2 size={16} className="animate-spin text-emerald-400 ml-2" />
        )}
      </motion.div>

      {/* Results Dropdown */}
      <AnimatePresence>
        {isExpanded && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full mt-3 left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0 w-[min(90vw,400px)] bg-black/60 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-2"
          >
            <div className="flex flex-col gap-1">
              {results.map((result) => (
                <button
                  key={`${result.media_type}-${result.id}`}
                  onClick={() => handleResultClick(result)}
                  className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-xl transition-all group text-left"
                >
                  <div className="w-10 h-14 flex-shrink-0 bg-white/5 rounded-lg overflow-hidden border border-white/5">
                    <img
                      src={tmdbService.getImageUrl(result.poster_path || result.profile_path, 'w92') || `https://picsum.photos/seed/${result.id}/92/138`}
                      alt={result.title || result.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold text-white truncate">
                      {result.title || result.name}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400/60">
                      {result.media_type}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
