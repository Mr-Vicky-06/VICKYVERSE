"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRouter } from "next/navigation";
import Link from "next/link";

export const Issue003Transition = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLParagraphElement>(null);
  const text2Ref = useRef<HTMLParagraphElement>(null);
  const text3Ref = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%", // Trigger when it enters the viewport
          toggleActions: "play none none none"
        }
      });

      tl.from(containerRef.current, {
        opacity: 0,
        duration: 0.5
      })
      .from(text1Ref.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      })
      .from(text2Ref.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.4")
      .from(text3Ref.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.4")
      .from(btnRef.current, {
        y: 20,
        scale: 0.9,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(1.7)"
      }, "-=0.2");
      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="w-full min-h-[50vh] bg-ink-black flex flex-col items-center justify-center relative overflow-hidden border-t-8 border-comic-red z-30 py-24"
    >
      <div className="absolute inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      
      <div className="comic-panel-dark px-6 py-2 mb-12 border-4 border-golden-yellow -rotate-1 inline-block shadow-[4px_4px_0_0_#E53935]">
        <span className="font-comic-mono font-bold text-comic-white text-2xl tracking-widest">ISSUE #003</span>
      </div>

      <div className="flex flex-col items-center gap-6 font-comic-display text-2xl md:text-3xl text-golden-yellow tracking-wider text-center px-4 max-w-4xl">
        <p ref={text1Ref} className="drop-shadow-[2px_2px_0_#050505]">
          Beyond the Origin lies a Universe of Engineering.
        </p>
        <p ref={text2Ref} className="drop-shadow-[2px_2px_0_#050505] text-comic-white text-xl md:text-2xl font-comic-sans">
          From Autonomous Agents to Neural Vision Systems. 14 Unique Projects. 14 Unique Issues.
        </p>
        <p ref={text3Ref} className="drop-shadow-[2px_2px_0_#050505] text-comic-blue text-lg md:text-xl font-comic-sans mb-8">
          Explore the VICKYVERSE Project Archive.
        </p>
        
        <Link 
          ref={btnRef}
          href="/projects" 
          className="inline-block comic-panel bg-comic-red text-comic-white font-comic-display text-2xl md:text-3xl px-8 py-4 transition-transform hover:scale-105 active:scale-95 shadow-[6px_6px_0_0_#050505] hover:shadow-[2px_2px_0_0_#050505] hover:translate-x-1 hover:translate-y-1"
        >
          ENTER THE ARCHIVE
        </Link>
      </div>
    </section>
  );
};
