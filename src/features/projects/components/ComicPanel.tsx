"use client";

import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/utils/cn";
import { isReducedMotion } from "@/utils/motion";

export const ComicPanel = ({ 
  children, 
  variant = 'vertical', 
  className,
  delay = 0,
  motionType = 'reveal'
}: { 
  children: ReactNode, 
  variant?: 'vertical' | 'horizontal' | 'broken' | 'splash',
  className?: string,
  delay?: number,
  motionType?: 'reveal' | 'fade' | 'slide' | 'rotate' | 'expand' | 'slam'
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Using a context ensures we can cleanly revert the animation on unmount
    const ctx = gsap.context(() => {
      const getMotionVars = () => {
        if (isReducedMotion()) return { opacity: 0 };
        
        switch (motionType) {
          case 'fade': return { opacity: 0 };
          case 'slide': return { x: -50, opacity: 0 };
          case 'rotate': return { rotation: -10, opacity: 0, scale: 0.9 };
          case 'expand': return { scale: 0.8, opacity: 0 };
          case 'slam': return { scale: 1.5, opacity: 0, rotation: 5 };
          case 'reveal':
          default: return { y: 50, opacity: 0, rotation: variant === 'broken' ? Math.random() * 4 - 2 : 0 };
        }
      };

      const getEase = () => {
        if (isReducedMotion()) return "power1.out";
        switch (motionType) {
          case 'slam': return "bounce.out";
          case 'expand': return "elastic.out(1, 0.5)";
          default: return "back.out(1.5)";
        }
      };

      gsap.from(panelRef.current, {
        scrollTrigger: {
          trigger: panelRef.current,
          start: "top 85%", // Trigger when top of panel hits 85% of viewport
          toggleActions: "play none none reverse", // Play on enter, reverse on leave back
        },
        ...getMotionVars(),
        duration: motionType === 'slam' ? 0.5 : 0.6,
        delay: delay,
        ease: getEase()
      });
    }, panelRef);

    return () => ctx.revert(); // Cleanup memory leaks
  }, [variant, delay, motionType]);

  const variants = {
    vertical: "aspect-[3/4]",
    horizontal: "aspect-[16/9] w-full",
    broken: "aspect-square border-dashed",
    splash: "w-full min-h-[60vh]",
  };

  return (
    <div 
      ref={panelRef} 
      className={cn(
        "comic-panel relative overflow-hidden flex flex-col", 
        variants[variant], 
        className
      )}
    >
      {/* Decorative inner border common in comics */}
      <div className="absolute inset-1 border-2 border-ink-black pointer-events-none z-10" />
      <div className="relative z-0 h-full w-full p-6 bg-comic-white/95">
        {children}
      </div>
    </div>
  );
};
