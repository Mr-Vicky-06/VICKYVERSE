import { IHeroSkill, SkillCategory } from "@/types/journey";
import { cn } from "@/utils/cn";

export const PowersChapter = ({ skills }: { skills: IHeroSkill[] }) => {
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<SkillCategory, IHeroSkill[]>);

  return (
    <section id="powers" className="w-full relative py-20 bg-comic-white text-ink-black">
      <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-10 mix-blend-overlay pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="mb-12 border-b-8 border-ink-black pb-4 inline-block">
          <h2 className="text-6xl md:text-8xl font-comic-display uppercase drop-shadow-[4px_4px_0_#FACC15]">Super Powers</h2>
          <p className="font-comic-mono text-xl text-comic-red mt-2">The Arsenal.</p>
        </div>

        <div className="space-y-16">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <div key={category}>
              <h3 className="text-4xl font-comic-display uppercase mb-6 bg-ink-black text-comic-white inline-block px-4 py-2 border-l-8 border-golden-yellow">
                {category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categorySkills.map((skill) => (
                  <SkillCard key={skill.id} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillCard = ({ skill }: { skill: IHeroSkill }) => (
  <div className="comic-panel p-6 relative group hover:-translate-y-2 hover:-translate-x-2 transition-transform duration-300 hover:shadow-[12px_12px_0_0_#050505] bg-deep-blue text-comic-white border-4 border-ink-black flex flex-col h-full">
    <div className="absolute top-0 right-0 bg-golden-yellow text-ink-black font-comic-mono text-xs font-bold px-3 py-1 border-b-4 border-l-4 border-ink-black">
      LVL {skill.powerLevel}
    </div>
    <h4 className="text-3xl font-comic-display uppercase text-golden-yellow mb-2 pr-12">{skill.name}</h4>
    <p className="font-comic-body text-sm opacity-90 mb-6 flex-grow min-h-[60px]">{skill.description}</p>
    
    <div className="w-full h-4 bg-ink-black border-2 border-comic-red mb-4 relative overflow-hidden">
      <div 
        className="h-full bg-comic-red relative z-10 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"
        style={{ transform: `scaleX(${skill.powerLevel / 100})` }}
      />
    </div>

    <div className="flex justify-between items-end border-t-2 border-comic-white/20 pt-4 mt-auto">
      <div>
        <span className="block font-comic-mono text-[10px] uppercase text-golden-yellow">Experience</span>
        <span className="font-comic-display text-xl">{skill.experienceYears} YRS</span>
      </div>
      <div className="text-right">
        <span className="block font-comic-mono text-[10px] uppercase text-golden-yellow">Status</span>
        <span className={cn(
          "font-comic-mono text-xs uppercase px-2 py-0.5 border border-current inline-block mt-1",
          (skill.learningStatus || "Mastered") === "Mastered" ? "text-green-400" : skill.learningStatus === "Actively Learning" ? "text-blue-400" : "text-yellow-400"
        )}>
          {skill.learningStatus || "Mastered"}
        </span>
      </div>
    </div>
  </div>
);
