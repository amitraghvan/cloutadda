"use client";

import { useEffect, useState, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const currentPath = pathname || "/";
  const previousPathRef = useRef(currentPath);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (previousPathRef.current !== currentPath) {
      previousPathRef.current = currentPath;

      if (!prefersReduced) {
        setIsTransitioning(true);
        window.scrollTo({ top: 0, behavior: "instant" });

        const timer = setTimeout(() => {
          setIsTransitioning(false);
          setTimeout(() => {
            ScrollTrigger.refresh();
          }, 80);
        }, 200);

        return () => {
          clearTimeout(timer);
          setIsTransitioning(false);
        };
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
        ScrollTrigger.refresh();
      }
    }
    return undefined;
  }, [currentPath, prefersReduced]);

  return (
    <div className="relative min-h-screen">
      <div
        className={`pointer-events-none fixed inset-0 z-[100] bg-[#F4F4F4] transition-opacity duration-200 ease-out ${
          isTransitioning ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      >
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#E91E63] via-[#25E6C1] to-[#FFDB38]" />
      </div>

      <div className="w-full">{children}</div>
    </div>
  );
}
