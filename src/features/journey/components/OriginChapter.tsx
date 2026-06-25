import { ComicPanel } from "@/features/projects/components/ComicPanel";
import Image from "next/image";

export const OriginChapter = () => (
  <section id="origin" className="w-full relative py-20 bg-ink-black text-comic-white overflow-hidden">
    <div className="container mx-auto px-4 max-w-6xl relative z-10">
      <div className="mb-12 border-b-8 border-comic-red pb-4 inline-block">
        <h2 className="text-6xl md:text-8xl font-comic-display uppercase drop-shadow-[4px_4px_0_#E53935]">The Origin</h2>
        <p className="font-comic-mono text-xl text-golden-yellow mt-2">Where it all began.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ComicPanel variant="splash" className="md:col-span-2 relative bg-deep-blue p-0 min-h-[50vh]">
          <div className="absolute inset-0">
            <Image src="/assets/images/journey/origin.webp" alt="Origin Splash" fill className="object-cover opacity-60 mix-blend-luminosity" />
            <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-40 mix-blend-overlay pointer-events-none" />
          </div>
          <div className="relative z-10 p-8 md:p-12 flex flex-col justify-end h-full">
            <div className="bg-comic-white text-ink-black p-6 border-4 border-ink-black shadow-[8px_8px_0_0_#050505] max-w-2xl relative">
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-golden-yellow border-2 border-ink-black transform rotate-45" />
              <p className="font-comic-body text-xl md:text-2xl uppercase font-bold leading-tight">
                &quot;I didn&apos;t start with a supercomputer. I started with a blank terminal and a burning curiosity.&quot;
              </p>
            </div>
          </div>
        </ComicPanel>

        <ComicPanel variant="vertical" delay={0.2} className="bg-golden-yellow text-ink-black border-4 border-ink-black">
          <h3 className="font-comic-display text-4xl mb-4">The First Terminal</h3>
          <p className="font-comic-body text-xl">
            In 2018, I wrote my first line of Python. The ability to command a machine to execute logic felt like magic. That single print statement ignited a passion that would consume my waking hours.
          </p>
        </ComicPanel>

        <ComicPanel variant="vertical" delay={0.4} className="bg-comic-red text-comic-white border-4 border-ink-black">
          <h3 className="font-comic-display text-4xl mb-4">The Evolution</h3>
          <p className="font-comic-body text-xl">
            From simple scripts to distributed systems, the journey was marked by late nights, countless stack traces, and the relentless pursuit of elegant architecture.
          </p>
        </ComicPanel>
      </div>
    </div>
  </section>
);
