"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useEffect, useRef } from "react";
import { IProject } from "@/types/project";
import { IssueCover } from "./IssueCover";
import Link from "next/link";
import gsap from "gsap";

export const ComicLibrary = ({ initialProjects }: { initialProjects: IProject[] }) => {
  const searchParams = useSearchParams();
  const gridRef = useRef<HTMLDivElement>(null);

  const category = searchParams.get("category") || "All";
  const sort = searchParams.get("sort") || "Newest";
  const search = searchParams.get("q")?.toLowerCase() || "";

  const filteredProjects = useMemo(() => {
    let filtered = [...initialProjects];

    if (category.toUpperCase() !== "ALL") {
      filtered = filtered.filter(p => p.categories.some(c => c.toUpperCase() === category.toUpperCase()));
    }

    if (search) {
      filtered = filtered.filter(
        p => p.title.toLowerCase().includes(search) || 
             p.technologies.some(t => t.toLowerCase().includes(search)) ||
             p.description.toLowerCase().includes(search)
      );
    }

    filtered.sort((a, b) => {
      if (sort === "Newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sort === "Oldest") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sort === "Alphabetical") return a.title.localeCompare(b.title);
      if (sort === "Featured") return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      if (sort === "Most Complex") {
        const diffMap: Record<string, number> = { "Expert": 4, "Advanced": 3, "Intermediate": 2, "Beginner": 1 };
        return diffMap[b.difficulty] - diffMap[a.difficulty];
      }
      return 0;
    });

    return filtered;
  }, [initialProjects, category, sort, search]);

  useEffect(() => {
    if (gridRef.current && gridRef.current.children.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          gridRef.current!.children,
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.05, ease: "power2.out", clearProps: "all" }
        );
      }, gridRef);
      return () => ctx.revert();
    }
  }, [filteredProjects]);

  return (
    <div className="w-full">
      <div className="mb-6 flex justify-between items-end border-b-4 border-ink-black pb-2">
        <h2 className="text-4xl font-comic-display text-comic-white uppercase">
          Issues Found: <span className="text-golden-yellow">{filteredProjects.length}</span>
        </h2>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="comic-panel p-12 text-center">
          <h3 className="text-3xl font-comic-display uppercase">No Issues Found in the Multiverse</h3>
          <p className="font-comic-body mt-4 text-ink-black/70">Try adjusting your temporal filters or search queries.</p>
        </div>
      ) : (
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProjects.map((project) => (
            <Link key={project.id} href={`/projects/${project.slug}`} className="block outline-none focus-visible:ring-4 focus-visible:ring-golden-yellow rounded-lg overflow-hidden">
              <IssueCover project={project} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
