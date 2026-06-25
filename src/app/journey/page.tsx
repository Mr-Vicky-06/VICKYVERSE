import { OriginChapter } from "@/features/journey/components/OriginChapter";
import { EducationChapter } from "@/features/journey/components/EducationChapter";
import { PowersChapter } from "@/features/journey/components/PowersChapter";
import { TimelineChapter } from "@/features/journey/components/TimelineChapter";
import { HackathonChapter } from "@/features/journey/components/HackathonChapter";
import { CollectorVault } from "@/features/journey/components/CollectorVault";
import { FutureVision } from "@/features/journey/components/FutureVision";

import { skills } from "@/data/skills";
import { timeline } from "@/data/timeline";
import { education } from "@/data/education";
import { hackathons } from "@/data/hackathons";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { futureVision } from "@/data/future";

export const metadata = {
  title: "The Journey | VICKYVERSE",
  description: "Experience the origin story and timeline of the developer.",
};

export default function JourneyPage() {
  const collectorItems = [...achievements, ...certifications];

  return (
    <main className="w-full min-h-screen bg-ink-black pt-24 overflow-hidden">
      <OriginChapter />
      <EducationChapter education={education} />
      <PowersChapter skills={skills} />
      <TimelineChapter timeline={timeline} />
      <HackathonChapter hackathons={hackathons} />
      <CollectorVault items={collectorItems} />
      <FutureVision vision={futureVision} />
    </main>
  );
}
