import { IProject } from "@/types/project";
import { cn } from "@/utils/cn";
import Image from "next/image";

export const IssueCover = ({ project, className }: { project: IProject; className?: string }) => {
  return (
    <div className={cn("group relative w-full aspect-[2/3] comic-panel-dark overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.02] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[12px_12px_0_0_#050505]", className)}>
      {/* Cover Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={project.coverImage} 
          alt={project.title} 
          fill 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300" 
        />
        <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-40 mix-blend-overlay pointer-events-none" />
      </div>

      {/* Top Banner */}
      <div className="relative z-10 w-full bg-comic-red border-b-4 border-ink-black px-4 py-2 flex justify-between items-center">
        <span className="font-comic-mono text-comic-white text-sm font-bold tracking-wider">ISSUE #{project.issueNumber}</span>
        <span className="font-comic-display text-golden-yellow text-sm uppercase tracking-widest">{project.categories && project.categories.length > 0 ? project.categories[0] : "PROJECT"}</span>
      </div>

      {/* Title Area */}
      <div className="absolute bottom-0 left-0 w-full z-10">
        {/* Gradient shadow for readability */}
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-ink-black to-transparent z-0" />
        
        <div className="relative z-10 p-6">
          <div className="inline-block bg-golden-yellow border-2 border-ink-black px-2 py-0.5 mb-2">
            <span className="font-comic-mono text-ink-black text-xs font-bold uppercase">{project.difficulty}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-comic-display text-comic-white uppercase leading-none drop-shadow-[4px_4px_0_#050505] group-hover:text-golden-yellow transition-colors duration-300">
            {project.title}
          </h2>
          <p className="font-comic-body text-comic-white text-sm mt-2 opacity-90 line-clamp-2 bg-ink-black/50 inline-block px-2">
            {project.subtitle}
          </p>
          <div className="flex flex-wrap gap-2 mt-4 pointer-events-auto relative z-30">
            {project.technologies.slice(0, 3).map(tech => (
              <span key={tech} className="bg-[url('/assets/textures/halftone-texture.svg')] bg-comic-white text-ink-black font-comic-mono text-[10px] font-bold uppercase px-2 py-1 border-2 border-ink-black shadow-[2px_2px_0_0_#050505] transition-all duration-200 hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[3px_3px_0_0_#050505]">
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="bg-[url('/assets/textures/halftone-texture.svg')] bg-comic-red text-comic-white font-comic-mono text-[10px] font-bold uppercase px-2 py-1 border-2 border-ink-black shadow-[2px_2px_0_0_#050505] transition-all duration-200 hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[3px_3px_0_0_#050505]">
                +{project.technologies.length - 3} MORE
              </span>
            )}
          </div>
        </div>
      </div>
      
      {/* Vintage barcode placeholder */}
      <div className="absolute bottom-4 right-4 z-20 w-12 h-16 bg-comic-white border-2 border-ink-black p-1 flex flex-col justify-between">
         <div className="flex-1 w-full flex space-x-[1px]">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="h-full bg-ink-black" style={{ width: (i * 7) % 3 === 0 ? '2px' : '4px' }} />
            ))}
         </div>
         <span className="text-[6px] text-center font-comic-mono mt-1 text-ink-black leading-none">{project.version}</span>
      </div>
    </div>
  );
};
