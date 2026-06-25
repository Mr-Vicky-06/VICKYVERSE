"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { profileData } from "@/data/profile";

export const ProtagonistSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Floating animation for the portrait
      gsap.to(portraitRef.current, {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Parallax scroll for background
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      // Scroll reveal sequence
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "top 30%",
          toggleActions: "play none none reverse"
        }
      });

      tl.from(leftColRef.current, {
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      })
      .from(rightColRef.current?.children || [], {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out"
      }, "-=0.4");
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[80vh] md:min-h-screen bg-deep-blue flex items-center justify-center py-24 px-4 overflow-hidden border-t-8 border-ink-black z-20"
    >
      {/* Parallax Background */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 scale-110"
        style={{ backgroundImage: "url('/assets/images/ai-command-center.png')" }}
      />

      {/* Halftone Overlay & Gradient mapping to match Issue #001 */}
      <div className="absolute inset-0 z-0 opacity-50 bg-[url('/assets/textures/halftone-texture.svg')] mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-deep-blue via-transparent to-deep-blue pointer-events-none opacity-80" />

      <div className="container mx-auto max-w-5xl relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        
        {/* LEFT SIDE: Portrait */}
        <div ref={leftColRef} className="flex justify-center md:justify-end">
          <div 
            ref={portraitRef}
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-golden-yellow shadow-[12px_12px_0_0_#050505] bg-ink-black overflow-hidden flex items-center justify-center"
          >
            {/* Inner Halftone for the frame */}
            <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-40 mix-blend-overlay z-10 pointer-events-none" />
            
            {!imgError ? (
              <Image 
                src={profileData.imagePath} 
                alt={`${profileData.name} Portrait`}
                fill
                className="object-cover z-0"
                sizes="(max-width: 768px) 16rem, 20rem"
                onError={() => setImgError(true)}
              />
            ) : (
              /* Fallback Placeholder */
              <div className="absolute inset-0 bg-gradient-to-tr from-comic-red to-deep-blue flex items-center justify-center z-0">
                <span className="font-comic-display text-4xl text-golden-yellow opacity-50">?</span>
              </div>
            )}
            
            {/* Soft inner glow overlay */}
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(255,204,0,0.2)] z-20 pointer-events-none rounded-full" />
          </div>
        </div>

        {/* RIGHT SIDE: Minimal Content */}
        <div ref={rightColRef} className="flex flex-col items-center md:items-start text-center md:text-left">
          
          <div className="comic-panel-dark px-4 py-1 mb-6 border-4 border-ink-black -rotate-2 inline-block shadow-[4px_4px_0_0_#050505]">
            <span className="font-comic-mono font-bold text-golden-yellow text-lg">ISSUE #{profileData.issueNumber}</span>
          </div>

          <h2 className="text-6xl md:text-8xl font-comic-display uppercase text-comic-white drop-shadow-[6px_6px_0_#E53935] leading-none mb-2">
            {profileData.name}
          </h2>

          <h3 className="text-xl md:text-2xl font-comic-mono uppercase text-golden-yellow mb-8 tracking-widest drop-shadow-[2px_2px_0_#050505]">
            {profileData.title}
          </h3>

          <p className="text-2xl md:text-3xl font-comic-display text-comic-white/90 leading-tight italic drop-shadow-[2px_2px_0_#050505]">
            &quot;{profileData.introduction}&quot;
          </p>
          
        </div>
      </div>
    </section>
  );
};
