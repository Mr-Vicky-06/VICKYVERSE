import { ICollectorItem } from "@/types/journey";
import { ComicPanel } from "@/features/projects/components/ComicPanel";
import Image from "next/image";

export const CollectorVault = ({ items }: { items: ICollectorItem[] }) => (
  <section id="vault" className="w-full relative py-20 bg-ink-black text-comic-white overflow-hidden">
    <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
    
    <div className="container mx-auto px-4 max-w-6xl relative z-10">
      <div className="mb-12 border-b-8 border-golden-yellow pb-4 inline-block text-center w-full md:w-auto md:text-left">
        <h2 className="text-6xl md:text-8xl font-comic-display uppercase drop-shadow-[4px_4px_0_#FACC15]">Collector Vault</h2>
        <p className="font-comic-mono text-xl text-comic-white mt-2">Relics, Achievements, and Certifications.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <CollectorCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </div>
  </section>
);

const CollectorCard = ({ item, index }: { item: ICollectorItem; index: number }) => (
  <div className="group relative">
    {/* Use perspective on a wrapper to achieve a 3D tilt without breaking standard transforms */}
    <ComicPanel 
      variant="vertical" 
      delay={index * 0.05} 
      className="border-4 border-ink-black transition-transform duration-300 group-hover:-translate-y-4 shadow-[8px_8px_0_0_#050505] flex flex-col h-full"
    >
      {item.badgeUrl && (
        <div className="w-full aspect-square relative mb-4 bg-comic-white border-4 border-ink-black overflow-hidden p-2">
          <Image src={item.badgeUrl} alt={item.title} fill className="object-contain p-4 group-hover:scale-110 transition-transform duration-300" />
        </div>
      )}
      <div className="flex flex-col flex-grow">
        <span className="font-comic-mono text-xs text-comic-red font-bold uppercase tracking-widest mb-1">{item.type}</span>
        <h3 className="font-comic-display text-2xl uppercase text-ink-black mb-2 leading-tight">{item.title}</h3>
        <span className="font-comic-body text-sm text-ink-black/80 font-bold mb-4">{item.provider}</span>
        {item.description && <p className="font-comic-body text-sm text-ink-black opacity-90 mt-auto">{item.description}</p>}
      </div>
    </ComicPanel>
  </div>
);
