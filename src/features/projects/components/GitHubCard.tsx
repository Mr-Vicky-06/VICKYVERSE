import { IGitHubMetrics } from "@/types/project";
import { Star, GitFork, GitCommit, FileCode2 } from "lucide-react";
import { cn } from "@/utils/cn";

export const GitHubCard = ({ metrics, className }: { metrics: IGitHubMetrics; className?: string }) => {
  return (
    <div className={cn("comic-panel p-6 flex flex-col gap-4", className)}>
      <div className="border-b-4 border-ink-black pb-4">
        <h3 className="font-comic-display text-3xl uppercase tracking-wider flex items-center gap-2">
          <FileCode2 className="w-8 h-8" />
          Source Matrix
        </h3>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <Stat icon={<Star />} label="Stars" value={metrics.stars} />
        <Stat icon={<GitFork />} label="Forks" value={metrics.forks} />
        <Stat icon={<GitCommit />} label="Commits" value={metrics.commits} />
        <Stat icon={<FileCode2 />} label="License" value={metrics.license} />
      </div>

      <div className="mt-2 flex flex-wrap gap-2">
        {metrics.languages.map((lang) => (
          <span key={lang} className="bg-deep-blue text-comic-white font-comic-mono text-xs px-2 py-1 border-2 border-ink-black">
            {lang}
          </span>
        ))}
      </div>
    </div>
  );
};

const Stat = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) => (
  <div className="flex flex-col">
    <span className="font-comic-mono text-sm text-ink-black/70 uppercase">{label}</span>
    <div className="font-comic-display text-2xl flex items-center gap-2">
      <span className="text-comic-red">{icon}</span>
      {value}
    </div>
  </div>
);
