"use client";

import { useRef } from "react";
import { MotionPresets } from "@/utils/motion";

export const MagneticButton = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (ref.current) MotionPresets.magneticPull(ref.current, e.nativeEvent);
  };

  const handleMouseLeave = () => {
    if (ref.current) MotionPresets.magneticRelease(ref.current);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ display: "inline-block" }}
    >
      {children}
    </div>
  );
};
