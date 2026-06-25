import { IProject } from "@/types/project";
import { ComicPanel } from "./ComicPanel";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, GitBranch } from "lucide-react";

export const SplashPage = ({ project }: { project: IProject }) => (
  <ComicPanel variant="splash" className="bg-ink-black text-comic-white flex flex-col justify-end p-0">
     <div className="absolute inset-0 z-0">
        <Image src={project.coverImage} alt={project.title} fill sizes="100vw" priority className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-black via-ink-black/50 to-transparent" />
        <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
     </div>
     <div className="relative z-10 p-8 md:p-16">
        <div className="flex items-center gap-4 mb-4">
          <span className="font-comic-mono text-golden-yellow text-xl border-2 border-golden-yellow bg-ink-black/80 px-3 py-1 w-max shadow-[4px_4px_0_0_#050505]">ISSUE #{project.issueNumber}</span>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="bg-ink-black/80 text-comic-white p-1 border-2 border-golden-yellow hover:bg-golden-yellow hover:text-ink-black transition-colors hover:scale-110 shadow-[4px_4px_0_0_#050505]" title="View Source on GitHub">
              <GitBranch size={28} strokeWidth={2.5} />
            </a>
          )}
        </div>
        <h1 className="text-6xl md:text-9xl font-comic-display uppercase leading-none drop-shadow-[8px_8px_0_#E53935] mb-6">
          {project.title}
        </h1>
        <p className="text-2xl md:text-4xl font-comic-body max-w-3xl text-comic-white bg-ink-black/90 inline-block px-4 py-2 border-l-4 border-golden-yellow shadow-[4px_4px_0_0_#050505]">
          {project.subtitle}
        </p>
        <div className="flex flex-wrap gap-3 mt-8 max-w-3xl">
          {project.technologies.map(tech => (
            <span key={tech} className="bg-[url('/assets/textures/halftone-texture.svg')] bg-comic-white text-ink-black font-comic-mono text-sm md:text-base font-bold uppercase px-3 py-1.5 border-2 border-ink-black shadow-[4px_4px_0_0_#050505] transition-all duration-200 hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0_0_#050505]">
              {tech}
            </span>
          ))}
        </div>
     </div>
  </ComicPanel>
);

export const StorySection = ({ story }: { story: IProject['story'] }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-6">
    <ComicPanel variant="vertical" delay={0.1}>
      <h3 className="font-comic-display text-4xl mb-4 uppercase text-comic-red">The Origin</h3>
      <p className="font-comic-body text-xl leading-relaxed text-ink-black">{story.origin}</p>
    </ComicPanel>
    <ComicPanel variant="vertical" delay={0.2} className="bg-deep-blue text-comic-white">
      <h3 className="font-comic-display text-4xl mb-4 uppercase text-golden-yellow">The Conflict</h3>
      <p className="font-comic-body text-xl leading-relaxed">{story.conflict}</p>
    </ComicPanel>
    <ComicPanel variant="horizontal" className="md:col-span-2" delay={0.3}>
      <h3 className="font-comic-display text-4xl mb-4 uppercase text-comic-red border-b-4 border-ink-black pb-2 inline-block">Development & Resolution</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
        <p className="font-comic-body text-xl leading-relaxed text-ink-black">{story.development}</p>
        <p className="font-comic-body text-xl leading-relaxed font-bold bg-golden-yellow/30 p-6 border-l-8 border-golden-yellow shadow-[4px_4px_0_0_#050505]">
          {story.resolution}
        </p>
      </div>
    </ComicPanel>
  </div>
);

export const ArchitectureSection = ({ architecture }: { architecture: string }) => (
  <ComicPanel variant="horizontal" className="mt-6 border-4 border-comic-red">
    <h3 className="font-comic-display text-4xl mb-4 uppercase text-ink-black">Architecture Blueprint</h3>
    <p className="font-comic-body text-xl leading-relaxed text-ink-black max-w-4xl">{architecture}</p>
  </ComicPanel>
);

export const TechStackSection = ({ technologies, demoUrl }: { technologies: string[], demoUrl?: string }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-6">
    <ComicPanel variant="vertical" className="justify-center items-center text-center bg-golden-yellow">
      <h3 className="font-comic-display text-4xl mb-8 uppercase text-ink-black">Powered By</h3>
      <div className="flex flex-wrap justify-center gap-4">
        {technologies.map(tech => (
          <span key={tech} className="font-comic-mono text-xl bg-ink-black text-comic-white px-4 py-2 border-2 border-comic-red shadow-[4px_4px_0_0_#E53935]">
            {tech}
          </span>
        ))}
      </div>
    </ComicPanel>
    {demoUrl && (
      <ComicPanel variant="vertical" className="justify-center items-center text-center bg-deep-blue text-comic-white">
         <h3 className="font-comic-display text-4xl mb-4 uppercase text-golden-yellow">Live Demo</h3>
         <p className="font-comic-body text-xl mb-8">Access the live construct and experience it yourself.</p>
         <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-comic-display text-3xl uppercase bg-comic-red px-8 py-4 border-4 border-ink-black shadow-[6px_6px_0_0_#050505] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0_0_#050505] transition-all">
           Launch <ExternalLink size={28} strokeWidth={3} />
         </a>
      </ComicPanel>
    )}
  </div>
);

export const LessonsSection = ({ challenges, solutions, future }: { challenges: string[], solutions: string[], future: string }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-6">
    <ComicPanel variant="horizontal" className="md:col-span-2 bg-ink-black text-comic-white">
      <h3 className="font-comic-display text-4xl mb-6 uppercase text-comic-red border-b-4 border-comic-red pb-2 inline-block">The Aftermath</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h4 className="font-comic-display text-2xl mb-4 text-golden-yellow">Major Challenges</h4>
          <ul className="list-disc pl-6 space-y-2 font-comic-body text-lg">
            {challenges.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-comic-display text-2xl mb-4 text-golden-yellow">Solutions Executed</h4>
          <ul className="list-disc pl-6 space-y-2 font-comic-body text-lg">
            {solutions.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      </div>
    </ComicPanel>
    <ComicPanel variant="horizontal" className="md:col-span-2 border-dashed border-4 border-ink-black bg-comic-white/50">
      <h3 className="font-comic-display text-3xl mb-4 uppercase text-ink-black">To Be Continued...</h3>
      <p className="font-comic-body text-xl leading-relaxed text-ink-black italic">{future}</p>
    </ComicPanel>
  </div>
);

export const NavigationSection = ({ prevSlug, nextSlug }: { prevSlug?: string, nextSlug?: string }) => (
  <div className="flex justify-between items-center w-full mt-12 mb-12 border-t-8 border-ink-black pt-8">
    {prevSlug ? (
      <Link href={`/projects/${prevSlug}`} className="inline-flex items-center gap-2 font-comic-display text-2xl md:text-4xl uppercase text-ink-black hover:text-comic-red transition-colors">
        <ArrowLeft size={32} strokeWidth={3} /> Previous Issue
      </Link>
    ) : <div />}
    
    <Link href="/projects" className="font-comic-mono text-lg underline uppercase hover:text-golden-yellow">
      Back to Library
    </Link>

    {nextSlug ? (
      <Link href={`/projects/${nextSlug}`} className="inline-flex items-center gap-2 font-comic-display text-2xl md:text-4xl uppercase text-ink-black hover:text-comic-red transition-colors">
        Next Issue <ArrowRight size={32} strokeWidth={3} />
      </Link>
    ) : <div />}
  </div>
);
