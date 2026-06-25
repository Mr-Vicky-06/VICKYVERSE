"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ComicButton } from "@/components/ui/ComicButton";

export const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Entrance animation sequence
      const tl = gsap.timeline({ delay: 2.2 }); // Wait for loading screen to finish
      
      tl.from(panelRef.current, {
        y: -50,
        opacity: 0,
        rotation: -10,
        duration: 0.8,
        ease: "back.out(1.7)"
      })
      .from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      }, "-=0.4")
      .from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      }, "-=0.8")
      .from(buttonsRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      }, "-=0.5");

      // Parallax scroll
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative w-full h-screen overflow-hidden bg-deep-blue flex items-center justify-center pt-20">
      {/* Parallax Background */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60 scale-110"
        style={{ backgroundImage: "url('/assets/images/hero-bg.webp')" }}
      />
      
      {/* Halftone Overlay */}
      <div className="absolute inset-0 z-0 opacity-40 bg-[url('/assets/textures/halftone-texture.svg')] mix-blend-overlay pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
        <div ref={panelRef} className="comic-panel-dark px-6 py-2 mb-6 border-4 border-ink-black -rotate-2 inline-block shadow-[4px_4px_0_0_#050505]">
          <span className="font-comic-mono font-bold text-golden-yellow text-xl">ISSUE #001</span>
        </div>

        <h1 
          ref={titleRef} 
          className="text-6xl md:text-8xl lg:text-[10rem] text-comic-white font-comic-display uppercase drop-shadow-[8px_8px_0_#E53935] leading-none mb-4"
        >
          Every Project
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-golden-yellow to-comic-red drop-shadow-[4px_4px_0_#050505]">Has An Origin Story</span>
        </h1>

        <p 
          ref={subtitleRef}
          className="mt-8 text-xl md:text-3xl font-comic-body max-w-2xl text-comic-white/90 bg-ink-black/50 p-4 border-l-8 border-golden-yellow backdrop-blur-sm"
        >
          Welcome to the construct. I engineer digital universes where performance meets narrative.
        </p>

        <div ref={buttonsRef} className="mt-12 flex flex-col sm:flex-row gap-6">
          <ComicButton variant="primary" size="lg">Start Reading</ComicButton>
          <ComicButton variant="secondary" size="lg">View Source Matrix</ComicButton>
        </div>
      </div>

      {/* Decorative Foreground Panel */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-deep-blue to-transparent z-10 pointer-events-none" />
    </section>
  );
};
