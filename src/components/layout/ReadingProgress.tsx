"use client";

import { useScroll, motion, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";

export const ReadingProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const pathname = usePathname();
  let issue = "VICKYVERSE";
  if (pathname === "/") issue = "ORIGIN STORY";
  else if (pathname.includes("/projects/")) issue = "CASE STUDY";
  else if (pathname === "/projects") issue = "THE ARCHIVE";
  else if (pathname === "/journey") issue = "THE JOURNEY";

  return (
    <div className="fixed top-20 left-0 w-full z-40 pointer-events-none mix-blend-difference text-comic-white">
      <div className="flex justify-between items-end px-4 sm:px-8 mb-1">
        <span className="font-comic-mono text-[10px] uppercase tracking-widest font-bold">Reading Progress</span>
        <span className="font-comic-mono text-[10px] uppercase tracking-widest font-bold">{issue}</span>
      </div>
      <div className="w-full h-1 bg-comic-white/20">
        <motion.div 
          className="h-full bg-comic-white origin-left"
          style={{ scaleX }}
        />
      </div>
    </div>
  );
};
