import { IFutureVision } from "@/types/journey";
import { ComicPanel } from "@/features/projects/components/ComicPanel";

export const FutureVision = ({ vision }: { vision: IFutureVision }) => (
  <section id="future" className="w-full relative py-32 bg-comic-red text-comic-white">
    <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
      <h2 className="text-6xl md:text-9xl font-comic-display uppercase drop-shadow-[8px_8px_0_#050505] mb-12">
        {vision.title}
      </h2>
      
      <div className={`grid grid-cols-1 md:grid-cols-2 ${vision.dreamProjects && vision.dreamProjects.length > 0 ? 'lg:grid-cols-3' : 'max-w-4xl mx-auto'} gap-8 mb-16 text-left`}>
        <ComicPanel variant="vertical" className="border-4 border-ink-black text-ink-black">
          <h3 className="font-comic-display text-3xl text-golden-yellow mb-4">Goals</h3>
          <ul className="list-disc pl-6 font-comic-body text-lg space-y-2 font-medium">
            {vision.goals.map((g, i) => <li key={i}>{g}</li>)}
          </ul>
        </ComicPanel>

        <ComicPanel variant="vertical" className="border-4 border-ink-black text-ink-black">
          <h3 className="font-comic-display text-3xl text-comic-red mb-4">Research</h3>
          <ul className="list-disc pl-6 font-comic-body text-lg space-y-2 font-medium">
            {vision.researchInterests.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </ComicPanel>

        {vision.dreamProjects && vision.dreamProjects.length > 0 && (
          <ComicPanel variant="vertical" className="border-4 border-ink-black text-ink-black">
            <h3 className="font-comic-display text-3xl text-ink-black mb-4 uppercase">Dream Projects</h3>
            <ul className="list-disc pl-6 font-comic-body text-lg space-y-2 font-medium">
              {vision.dreamProjects.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </ComicPanel>
        )}
      </div>

      {vision.longTermVision && (
        <div className="bg-ink-black p-8 md:p-12 border-8 border-comic-white shadow-[16px_16px_0_0_#050505] relative inline-block mx-auto max-w-4xl text-left">
          <p className="font-comic-body text-2xl md:text-4xl leading-relaxed italic text-comic-white">
            &quot;{vision.longTermVision}&quot;
          </p>
        </div>
      )}

      <div className="mt-32">
        <span className="font-comic-display text-5xl md:text-7xl uppercase text-ink-black tracking-widest">To Be Continued...</span>
      </div>
    </div>
  </section>
);
