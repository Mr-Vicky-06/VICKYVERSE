import { IHackathon } from "@/types/journey";
import { ComicPanel } from "@/features/projects/components/ComicPanel";
import Image from "next/image";

export const HackathonChapter = ({ hackathons }: { hackathons: IHackathon[] }) => (
  <section id="hackathons" className="w-full relative py-20 bg-comic-red text-comic-white border-b-8 border-ink-black">
    <div className="container mx-auto px-4 max-w-6xl relative z-10">
      <div className="mb-12 border-b-8 border-ink-black pb-4 inline-block text-center w-full md:w-auto md:text-left">
        <h2 className="text-6xl md:text-8xl font-comic-display uppercase drop-shadow-[4px_4px_0_#050505]">Hackathons</h2>
        <p className="font-comic-mono text-xl text-ink-black mt-2 font-bold">The Proving Grounds.</p>
      </div>

      <div className="space-y-16">
        {hackathons.map((hackathon) => (
          <ComicPanel key={hackathon.id} variant="horizontal" delay={0.1} className="bg-ink-black text-comic-white border-4 border-ink-black shadow-[12px_12px_0_0_#050505] relative overflow-hidden group">
            <div className="flex flex-col md:flex-row justify-between items-start border-b-4 border-comic-white pb-6 mb-6">
              <div>
                <h3 className="font-comic-display text-4xl text-golden-yellow uppercase mb-2">{hackathon.event}</h3>
                <p className="font-comic-mono text-lg">{hackathon.theme}</p>
              </div>
              <div className="mt-4 md:mt-0 md:text-right text-left">
                <span className="bg-comic-red font-comic-mono font-bold text-sm px-3 py-1 uppercase">{hackathon.duration}</span>
                <p className="font-comic-display text-2xl mt-2 text-comic-white">{hackathon.result}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-comic-display text-2xl text-comic-red mb-4">The Stack</h4>
                <div className="flex flex-wrap gap-2 mb-8">
                  {hackathon.technologies?.map((tech) => (
                    <span key={tech} className="font-comic-mono text-xs border border-comic-white px-2 py-1 uppercase">{tech}</span>
                  ))}
                </div>

                <h4 className="font-comic-display text-2xl text-golden-yellow mb-4">The Squad</h4>
                <p className="font-comic-body text-lg italic">{hackathon.team}</p>
              </div>

              {hackathon.lessonsLearned && hackathon.lessonsLearned.length > 0 && (
                <div>
                  <h4 className="font-comic-display text-2xl text-comic-white mb-4">Lessons Learned</h4>
                  <ul className="list-disc pl-6 font-comic-body text-lg space-y-2 opacity-90">
                    {hackathon.lessonsLearned.map((lesson, i) => (
                      <li key={i}>{lesson}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {hackathon.illustration && (
              <div className="absolute bottom-0 right-4 w-32 h-32 md:w-48 md:h-48 z-0 pointer-events-none opacity-80 transition-transform duration-300 group-hover:scale-110">
                <Image src={hackathon.illustration} alt="Hackathon Spidey" fill className="object-contain object-bottom" />
              </div>
            )}
          </ComicPanel>
        ))}
      </div>
    </div>
  </section>
);
