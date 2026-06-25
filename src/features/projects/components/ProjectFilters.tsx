"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { cn } from "@/utils/cn";
import { PROJECT_CATEGORIES } from "@/data/projects";

const SORTS = ["Newest", "Oldest", "Most Complex", "Featured", "Alphabetical"];

export const ProjectFilters = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "All";
  const currentSort = searchParams.get("sort") || "Newest";
  const currentSearch = searchParams.get("q") || "";

  const [searchValue, setSearchValue] = useState(currentSearch);

  const createQueryString = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "All") {
      params.set(name, value);
    } else {
      params.delete(name);
    }
    router.push(pathname + "?" + params.toString(), { scroll: false });
  };

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      createQueryString("q", searchValue);
    }, 300);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue]);

  return (
    <div className="w-full flex flex-col gap-6 p-6 comic-panel-dark">
      {/* Search Bar */}
      <div className="relative w-full max-w-md border-4 border-ink-black shadow-[4px_4px_0_0_#050505]">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-ink-black">
          <Search size={24} />
        </div>
        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-comic-white text-ink-black font-comic-display text-xl uppercase placeholder-ink-black/50 focus:outline-none focus:ring-4 focus:ring-golden-yellow"
          placeholder="SEARCH MATRIX..."
        />
      </div>

      <div className="flex flex-col xl:flex-row justify-between gap-6">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 flex-1">
          {PROJECT_CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => createQueryString("category", category)}
              className={cn(
                "px-4 py-1 border-2 border-ink-black font-comic-mono text-sm uppercase transition-all duration-200 shadow-[2px_2px_0_0_#050505] active:translate-y-0.5 active:translate-x-0.5 active:shadow-none",
                currentCategory.toUpperCase() === category.toUpperCase() 
                  ? "bg-golden-yellow text-ink-black font-bold" 
                  : "bg-comic-white text-ink-black hover:bg-comic-red hover:text-comic-white"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <span className="font-comic-display text-golden-yellow uppercase text-xl shrink-0">Sort By:</span>
          <select 
            value={currentSort}
            onChange={(e) => createQueryString("sort", e.target.value)}
            className="bg-comic-white text-ink-black font-comic-mono border-2 border-ink-black p-2 shadow-[2px_2px_0_0_#050505] focus:outline-none focus:ring-2 focus:ring-golden-yellow uppercase"
          >
            {SORTS.map(sort => (
              <option key={sort} value={sort}>{sort}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
