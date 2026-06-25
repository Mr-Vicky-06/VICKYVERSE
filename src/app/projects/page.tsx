import { ProjectFilters } from "@/features/projects/components/ProjectFilters";
import { ComicLibrary } from "@/features/projects/components/ComicLibrary";
import { projects } from "@/data/projects";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Projects | VICKYVERSE",
  description: "Explore the comic library of projects.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-deep-blue pt-32 pb-20 relative">
      <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-6xl md:text-8xl font-comic-display text-comic-white uppercase drop-shadow-[6px_6px_0_#E53935]">
            Project Archive
          </h1>
          <p className="text-xl md:text-2xl font-comic-body text-golden-yellow mt-4 uppercase tracking-widest bg-ink-black inline-block px-4 py-1 border-2 border-golden-yellow">
            Select an issue to begin reading
          </p>
        </div>

        <div className="flex flex-col gap-8">
          <Suspense fallback={<div className="h-48 comic-panel-dark animate-pulse border-4 border-ink-black" />}>
            <ProjectFilters />
            <ComicLibrary initialProjects={projects} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
