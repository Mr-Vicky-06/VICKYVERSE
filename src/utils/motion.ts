import gsap from "gsap";

/**
 * Global Motion Utilities
 * Checks for reduced motion preference before executing animations.
 */
export const isReducedMotion = () => {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  return false;
};

// Centralized Animation Registry
export const MotionPresets = {
  // Panel reveal animation (scroll triggers)
  panelReveal: (element: HTMLElement | string) => {
    if (isReducedMotion()) {
      gsap.set(element, { opacity: 1, scale: 1, y: 0 });
      return;
    }
    gsap.fromTo(
      element,
      { y: 50, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.5)", clearProps: "all" }
    );
  },
  
  // Comic slam (heavy drop for impact)
  comicSlam: (element: HTMLElement | string) => {
    if (isReducedMotion()) return;
    gsap.fromTo(
      element,
      { scale: 2, opacity: 0, rotation: 5 },
      { scale: 1, opacity: 1, rotation: 0, duration: 0.5, ease: "bounce.out" }
    );
  },
  
  // Standard hover lift for cards
  hoverLift: (element: HTMLElement | string) => {
    if (isReducedMotion()) return;
    gsap.to(element, { y: -8, x: -8, boxShadow: "12px 12px 0px 0px #050505", duration: 0.3, ease: "power2.out" });
  },
  
  // Hover drop (reset) for cards
  hoverDrop: (element: HTMLElement | string) => {
    if (isReducedMotion()) return;
    gsap.to(element, { y: 0, x: 0, boxShadow: "8px 8px 0px 0px #050505", duration: 0.3, ease: "power2.out" });
  },

  // Bubble pop effect for comic words
  bubblePop: (element: HTMLElement | string) => {
    if (isReducedMotion()) return;
    gsap.fromTo(
      element,
      { scale: 0, opacity: 1 },
      { scale: 1.5, opacity: 0, duration: 0.6, ease: "back.out(2)" }
    );
  },

  // Magnetic Pull interaction for desktop buttons
  magneticPull: (element: HTMLElement, e: MouseEvent, strength: number = 20) => {
    if (isReducedMotion()) return;
    const rect = element.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * strength;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * strength;
    
    gsap.to(element, { x, y, duration: 0.3, ease: "power3.out" });
  },

  // Magnetic Release
  magneticRelease: (element: HTMLElement) => {
    if (isReducedMotion()) return;
    gsap.to(element, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
  }
};
