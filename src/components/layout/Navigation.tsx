"use client";

import { useState, useEffect } from "react";
import { cn } from "@/utils/cn";
import { Menu, X, Briefcase, Mail, GitBranch } from "lucide-react";
import { ComicButton } from "@/components/ui/ComicButton";
import Link from "next/link";
import Image from "next/image";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isConstructOpen, setIsConstructOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b-4 border-transparent",
        scrolled ? "bg-deep-blue/90 backdrop-blur-md border-ink-black shadow-[0_4px_0_0_#050505]" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="block">
                <span className="font-comic-display text-3xl md:text-4xl tracking-widest text-golden-yellow drop-shadow-[2px_2px_0_#050505]">
                  VICKYVERSE
                </span>
              </Link>
            </div>
            
            <div className="hidden md:flex space-x-8 items-center">
              <NavLink href="/projects">Issues</NavLink>
              <NavLink href="/journey">Journey</NavLink>
              <div className="relative">
                <ComicButton variant="primary" size="sm" onClick={() => setIsConstructOpen(!isConstructOpen)}>Enter Construct</ComicButton>
                {isConstructOpen && (
                  <div className="absolute right-0 mt-4 w-48 bg-comic-white border-4 border-ink-black shadow-[6px_6px_0_0_#050505] flex flex-col p-2 z-50">
                    <a href="mailto:mageshvignesh2006@gmail.com" className="flex items-center gap-3 p-2 hover:bg-golden-yellow font-comic-mono text-ink-black font-bold uppercase transition-colors border-2 border-transparent hover:border-ink-black" onClick={() => setIsConstructOpen(false)}>
                      <Mail size={20} strokeWidth={2.5} /> Email
                    </a>
                    <a href="https://www.linkedin.com/in/m-vignesh-677915295" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-2 hover:bg-comic-red hover:text-comic-white font-comic-mono text-ink-black font-bold uppercase transition-colors border-2 border-transparent hover:border-ink-black" onClick={() => setIsConstructOpen(false)}>
                      <Briefcase size={20} strokeWidth={2.5} /> LinkedIn
                    </a>
                    <a href="https://github.com/Mr-Vicky-06/" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-2 hover:bg-deep-blue hover:text-comic-white font-comic-mono text-ink-black font-bold uppercase transition-colors border-2 border-transparent hover:border-ink-black" onClick={() => setIsConstructOpen(false)}>
                      <GitBranch size={20} strokeWidth={2.5} /> GitHub
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="text-comic-white hover:text-golden-yellow p-2 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={32} strokeWidth={3} /> : <Menu size={32} strokeWidth={3} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-ink-black/95 flex flex-col items-center justify-center space-y-8">
          <NavLink href="/projects" onClick={() => setIsOpen(false)} mobile>Issues</NavLink>
          <NavLink href="/journey" onClick={() => setIsOpen(false)} mobile>Journey</NavLink>
          <ComicButton variant="primary" size="lg" onClick={() => { setIsOpen(false); setIsConstructOpen(!isConstructOpen); }}>Enter Construct</ComicButton>
          
          {isConstructOpen && (
            <div className="flex gap-6 mt-4">
              <a href="mailto:mageshvignesh2006@gmail.com" className="p-3 bg-golden-yellow text-ink-black border-4 border-ink-black shadow-[4px_4px_0_0_#050505] hover:scale-110 transition-transform">
                <Mail size={28} strokeWidth={2.5} />
              </a>
              <a href="https://www.linkedin.com/in/m-vignesh-677915295" target="_blank" rel="noreferrer" className="p-3 bg-comic-red text-comic-white border-4 border-ink-black shadow-[4px_4px_0_0_#050505] hover:scale-110 transition-transform">
                <Briefcase size={28} strokeWidth={2.5} />
              </a>
              <a href="https://github.com/Mr-Vicky-06/" target="_blank" rel="noreferrer" className="p-3 bg-deep-blue text-comic-white border-4 border-ink-black shadow-[4px_4px_0_0_#050505] hover:scale-110 transition-transform">
                <GitBranch size={28} strokeWidth={2.5} />
              </a>
            </div>
          )}
        </div>
      )}
    </>
  );
};

const NavLink = ({ href, children, mobile = false, onClick }: { href: string, children: React.ReactNode, mobile?: boolean, onClick?: () => void }) => (
  <Link 
    href={href} 
    onClick={onClick}
    className={cn(
      "font-comic-display uppercase tracking-widest hover:text-golden-yellow transition-colors drop-shadow-[2px_2px_0_#050505]",
      mobile ? "text-5xl text-comic-white" : "text-2xl text-comic-white"
    )}
  >
    {children}
  </Link>
);
