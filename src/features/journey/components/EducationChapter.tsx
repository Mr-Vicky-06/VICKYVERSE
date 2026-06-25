import { IEducation } from "@/types/journey";
import { ComicPanel } from "@/features/projects/components/ComicPanel";
import Image from "next/image";

export const EducationChapter = ({ education }: { education: IEducation[] }) => (
  <section id="education" className="w-full relative py-20 bg-comic-white text-ink-black border-y-8 border-ink-black">
    <div className="container mx-auto px-4 max-w-6xl relative z-10">
      <div className="mb-12 border-b-8 border-comic-red pb-4 inline-block text-center w-full md:w-auto md:text-left">
        <h2 className="text-6xl md:text-8xl font-comic-display uppercase drop-shadow-[4px_4px_0_#E53935]">The Academy</h2>
      </div>

      <div className="space-y-12">
        {education.map((edu) => (
          <div key={edu.id} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ComicPanel variant="vertical" delay={0.1} className="md:col-span-1 bg-ink-black text-comic-white border-4 border-ink-black">
              <h3 className="font-comic-display text-4xl mb-2 text-golden-yellow">{edu.institution}</h3>
              <p className="font-comic-mono text-lg uppercase mb-4 opacity-80">{edu.timeline}</p>
              <div className="mt-auto">
                <span className="bg-comic-red text-comic-white font-comic-mono text-sm px-2 py-1 uppercase">Degree</span>
                <p className="font-comic-display text-2xl mt-2">{edu.degree}</p>
              </div>
            </ComicPanel>

            <ComicPanel variant="horizontal" delay={0.2} className="md:col-span-2 bg-comic-white text-ink-black border-4 border-ink-black relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="font-comic-display text-3xl mb-4 border-b-4 border-ink-black pb-2 inline-block">Major Learning</h4>
                <p className="font-comic-body text-xl italic mb-6">{edu.majorLearning}</p>

                <h4 className="font-comic-display text-2xl mb-4 text-comic-red">Key Highlights</h4>
                <ul className="list-disc pl-6 space-y-2 font-comic-body text-lg">
                  {edu.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
              {edu.illustration && (
                <div className="absolute bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 z-0 pointer-events-none opacity-90 transition-transform duration-300 group-hover:scale-110">
                  <Image src={edu.illustration} alt="Education Spidey" fill className="object-contain object-bottom" />
                </div>
              )}
            </ComicPanel>
          </div>
        ))}
      </div>
    </div>
  </section>
);
