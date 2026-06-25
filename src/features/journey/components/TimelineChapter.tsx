import { ITimelineNode } from "@/types/journey";
import { ComicPanel } from "@/features/projects/components/ComicPanel";
import { cn } from "@/utils/cn";

export const TimelineChapter = ({ timeline }: { timeline: ITimelineNode[] }) => (
  <section id="timeline" className="w-full relative py-20 bg-deep-blue text-comic-white">
    <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-10 mix-blend-overlay pointer-events-none" />
    
    <div className="container mx-auto px-4 max-w-5xl relative z-10">
      <div className="mb-16 border-b-8 border-golden-yellow pb-4 inline-block text-center w-full md:w-auto md:text-left">
        <h2 className="text-6xl md:text-8xl font-comic-display uppercase drop-shadow-[4px_4px_0_#050505]">The Journey</h2>
        <p className="font-comic-mono text-xl text-comic-white mt-2">Chronicles of a Developer.</p>
      </div>

      <div className="relative border-l-8 border-ink-black ml-4 md:ml-8 space-y-12 pb-12">
        {timeline.map((node) => (
          <div key={node.id} className="relative pl-8 md:pl-12 group">
            {/* Timeline Node marker */}
            <div className="absolute w-8 h-8 bg-golden-yellow border-4 border-ink-black rounded-full -left-[20px] top-4 group-hover:scale-125 transition-transform duration-300 shadow-[2px_2px_0_0_#050505] z-20" />
            
            <ComicPanel variant="horizontal" delay={0.1} className={cn(
              "w-full border-4 border-ink-black",
              node.category === "Education" ? "bg-comic-white text-ink-black" :
              node.category === "Hackathon" ? "bg-comic-red text-comic-white" :
              node.category === "Project" ? "bg-ink-black text-comic-white border-golden-yellow" :
              "bg-golden-yellow text-ink-black"
            )}>
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b-4 border-current pb-4 mb-4 opacity-90">
                <span className="font-comic-display text-3xl md:text-4xl uppercase">{node.date}</span>
                <span className="font-comic-mono text-sm font-bold uppercase px-3 py-1 border-2 border-current rounded-full self-start">
                  {node.category}
                </span>
              </div>
              <h3 className="text-4xl md:text-5xl font-comic-display uppercase mb-4 leading-none">{node.title}</h3>
              <p className="font-comic-body text-xl leading-relaxed">{node.description}</p>
            </ComicPanel>
          </div>
        ))}
      </div>
    </div>
  </section>
);
