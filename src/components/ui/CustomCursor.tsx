"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { isReducedMotion } from "@/utils/motion";

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ default: false, pointer: false, isHovering: false });
  
  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    if (isReducedMotion()) return;
    
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Check for custom cursor images
    const checkImage = (src: string, key: "default" | "pointer") => {
      const img = new window.Image();
      img.src = src;
      img.onload = () => {
        stateRef.current[key] = true;
        if (key === "default" && !stateRef.current.isHovering) {
          cursor.classList.remove("mix-blend-difference");
          cursor.style.backgroundImage = `url('/assets/cursor/cursor.png')`;
          cursor.style.backgroundSize = "contain";
          cursor.style.backgroundRepeat = "no-repeat";
          cursor.style.backgroundPosition = "center";
          gsap.to(cursor, { scale: 2, backgroundColor: "transparent", border: "none", duration: 0.2 });
        }
      };
      img.onerror = () => {
        stateRef.current[key] = false;
      };
    };

    checkImage("/assets/cursor/cursor.png", "default");
    checkImage("/assets/cursor/pointer.png", "pointer");

    const ctx = gsap.context(() => {
      // Move cursor
      const onMouseMove = (e: MouseEvent) => {
        gsap.to(cursor, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.1,
          ease: "power2.out"
        });
      };

      // Hover effect on interactable elements via delegation
      const handleMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (target.closest("a, button, input, [role='button']")) {
          stateRef.current.isHovering = true;
          if (stateRef.current.pointer) {
            cursor.classList.remove("mix-blend-difference");
            cursor.style.backgroundImage = `url('/assets/cursor/pointer.png')`;
            cursor.style.backgroundSize = "contain";
            cursor.style.backgroundRepeat = "no-repeat";
            cursor.style.backgroundPosition = "center";
            gsap.to(cursor, { scale: 2.5, backgroundColor: "transparent", border: "none", duration: 0.2 });
          } else {
            cursor.classList.add("mix-blend-difference");
            cursor.style.backgroundImage = "none";
            gsap.to(cursor, { scale: 2.5, backgroundColor: "transparent", border: "2px solid #E53935", duration: 0.3 });
          }
        }
      };

      const handleMouseOut = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (target.closest("a, button, input, [role='button']")) {
          stateRef.current.isHovering = false;
          if (stateRef.current.default) {
            cursor.classList.remove("mix-blend-difference");
            cursor.style.backgroundImage = `url('/assets/cursor/cursor.png')`;
            cursor.style.backgroundSize = "contain";
            cursor.style.backgroundRepeat = "no-repeat";
            cursor.style.backgroundPosition = "center";
            gsap.to(cursor, { scale: 2, backgroundColor: "transparent", border: "none", duration: 0.2 });
          } else {
            cursor.classList.add("mix-blend-difference");
            cursor.style.backgroundImage = "none";
            gsap.to(cursor, { scale: 1, backgroundColor: "#E53935", border: "none", duration: 0.3 });
          }
        }
      };

      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseover", handleMouseOver);
      window.addEventListener("mouseout", handleMouseOut);

      return () => {
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseover", handleMouseOver);
        window.removeEventListener("mouseout", handleMouseOut);
      };
    }, cursorRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={cursorRef} 
      className="fixed top-0 left-0 w-4 h-4 bg-comic-red rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      style={{ transform: "translate(-50%, -50%)" }}
    />
  );
};
