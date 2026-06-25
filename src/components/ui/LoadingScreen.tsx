"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";

export const LoadingScreen = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Disable scrolling while loading
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      // Progress bar animation
      gsap.to(barRef.current, {
        xPercent: 100,
        duration: 1,
        repeat: -1,
        ease: "none"
      });

      const tl = gsap.timeline({
        onComplete: () => {
          setIsLoading(false);
          document.body.style.overflow = "auto";
        }
      });

    tl.fromTo(textRef.current, 
      { opacity: 0, scale: 0.8 }, 
      { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.7)" }
    )
    .to(textRef.current, { 
      opacity: 0, 
      scale: 1.2, 
      duration: 0.5, 
      delay: 0.5, // Hold for half a second
      ease: "power2.in" 
    })
      .to(containerRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "power4.inOut"
      });
    }, containerRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = "auto";
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-ink-black flex items-center justify-center flex-col"
    >
      {/* Halftone texture */}
      <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-20 mix-blend-overlay" />
      
      <div ref={textRef} className="flex flex-col items-center z-10">
        <h1 className="text-4xl md:text-6xl text-golden-yellow font-comic-display tracking-widest drop-shadow-[4px_4px_0_#050505]">
          INKING PANELS...
        </h1>
      </div>
      
      <div className="mt-8 w-64 h-4 border-4 border-comic-white bg-transparent relative overflow-hidden">
        <div ref={barRef} className="absolute top-0 -left-full w-full h-full bg-comic-red" />
      </div>
    </div>
  );
};
