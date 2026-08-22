import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/* TypeScript augmentation for window.matchMedia */
declare interface Window {
  matchMedia: (query: string) => {
    matches: boolean;
    media: string;
    addListener: (this: Window, callback: (this: Window, ev: MediaQueryListEvent) => void) => void;
    removeListener: (this: Window, callback: (this: Window, ev: MediaQueryListEvent) => void) => void;
  };
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function useIsMobile(): boolean {
  const { matches } = window.matchMedia('(max-width: 768px)');
  return matches;
}