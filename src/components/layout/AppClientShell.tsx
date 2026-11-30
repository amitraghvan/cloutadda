"use client";

import { type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { SmoothScrollProvider } from "@/components/animation/SmoothScrollProvider";
import { ScrollProgress } from "@/components/animation/ScrollProgress";
import { PageTransition } from "@/components/animation/PageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export function AppClientShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <ScrollProgress />
        <Navbar />
        <PageTransition>
          <main id="main-content" className="relative z-10 min-h-screen bg-[#F4F4F4]">
            {children}
          </main>
        </PageTransition>
        <Footer />
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
