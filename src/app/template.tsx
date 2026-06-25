"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  // Simulates a comic page turn
  const variants: Variants = {
    hidden: { 
      opacity: 0, 
      rotateY: shouldReduceMotion ? 0 : 15,
      transformPerspective: 1200,
      transformOrigin: "left center"
    },
    enter: { 
      opacity: 1, 
      rotateY: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: "easeOut"
      }
    },
  };

  return (
    <motion.div
      key={pathname}
      variants={variants}
      initial="hidden"
      animate="enter"
      className="w-full h-full relative"
    >
      {children}
    </motion.div>
  );
}
