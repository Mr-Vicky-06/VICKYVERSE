"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { isReducedMotion } from "@/utils/motion";

export const ComicBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || isReducedMotion()) return;

    const ctx = gsap.context(() => {
      const particles = gsap.utils.toArray<HTMLElement>(".dust-particle");
      
      particles.forEach((particle) => {
        gsap.to(particle, {
          y: () => `-=${gsap.utils.random(100, 200)}`,
          x: () => `+=${gsap.utils.random(-50, 50)}`,
          rotation: () => gsap.utils.random(-180, 180),
          duration: () => gsap.utils.random(10, 20),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: () => gsap.utils.random(0, -10)
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-ink-black">
      {/* Halftone texture overlay */}
      <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-10 mix-blend-overlay" />
      
      {/* Generated dust particles without impure math */}
      {[...Array(20)].map((_, i) => {
        const size = (i * 7) % 4 + 1;
        const left = (i * 13) % 100;
        const top = (i * 29) % 100;
        return (
          <div
            key={i}
            className="dust-particle absolute rounded-full bg-comic-white opacity-[0.03]"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              top: `${top}%`,
            }}
          />
        );
      })}
    </div>
  );
};
