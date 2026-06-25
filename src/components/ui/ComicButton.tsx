import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface ComicButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'default' | 'lg' | 'sm';
}

export const ComicButton = ({ 
  className, 
  variant = 'primary', 
  size = 'default', 
  children, 
  ...props 
}: ComicButtonProps) => {
  const baseStyles = "relative font-comic-display uppercase tracking-wider transition-all duration-150 active:translate-y-1 active:translate-x-1 active:shadow-[0px_0px_0_0_#050505] outline-none focus-visible:ring-4 focus-visible:ring-golden-yellow inline-flex items-center justify-center";
  
  const variants = {
    primary: "bg-comic-red text-comic-white border-4 border-ink-black shadow-[4px_4px_0_0_#050505] hover:shadow-[6px_6px_0_0_#050505] hover:-translate-y-0.5 hover:-translate-x-0.5",
    secondary: "bg-comic-white text-ink-black border-4 border-ink-black shadow-[4px_4px_0_0_#050505] hover:shadow-[6px_6px_0_0_#050505] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:bg-gray-100",
    ghost: "bg-transparent text-comic-white hover:bg-ink-black/20",
  };

  const sizes = {
    default: "px-6 py-3 text-xl",
    sm: "px-4 py-2 text-lg",
    lg: "px-8 py-4 text-3xl",
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], sizes[size], className)} 
      {...props}
    >
      {children}
    </button>
  );
};
