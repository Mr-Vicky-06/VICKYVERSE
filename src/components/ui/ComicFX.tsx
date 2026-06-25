"use client";

import { useEffect, useState } from "react";
import { isReducedMotion, MotionPresets } from "@/utils/motion";

const fxWords = ["POW!", "BAM!", "THWIP!", "ZAP!", "BOOM!"];

export const ComicFX = () => {
  const [fx, setFx] = useState<{ id: number, text: string, x: number, y: number, rotation: number }[]>([]);

  useEffect(() => {
    if (isReducedMotion()) return;
    
    let fxId = 0;

    const handleClick = (e: MouseEvent) => {
      // 30% chance on click to show a word
      if (Math.random() > 0.3) return; 
      
      const newFx = {
        id: fxId++,
        text: fxWords[Math.floor(Math.random() * fxWords.length)],
        x: e.clientX,
        y: e.clientY,
        rotation: Math.random() * 40 - 20
      };
      
      setFx((prev) => [...prev, newFx]);
      
      setTimeout(() => {
        setFx((prev) => prev.filter(f => f.id !== newFx.id));
      }, 1000);
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      {fx.map((item) => (
        <div
          key={item.id}
          className="fixed pointer-events-none z-[9999] font-comic-display text-5xl md:text-7xl text-golden-yellow drop-shadow-[4px_4px_0_#E53935]"
          style={{ left: item.x, top: item.y, transform: `translate(-50%, -50%) rotate(${item.rotation}deg)` }}
          ref={(el) => {
            if (el) MotionPresets.bubblePop(el);
          }}
        >
          {item.text}
        </div>
      ))}
    </>
  );
};
