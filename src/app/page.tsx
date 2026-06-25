import { Navigation } from "@/components/layout/Navigation";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { HeroSection } from "@/features/home/components/HeroSection";
import { ProtagonistSection } from "@/features/home/components/ProtagonistSection";
import { Issue003Transition } from "@/features/home/components/Issue003Transition";

export default function Home() {
  return (
    <main className="relative bg-deep-blue min-h-screen">
      <LoadingScreen />
      <Navigation />
      <HeroSection />
      <ProtagonistSection />
      <Issue003Transition />
    </main>
  );
}
