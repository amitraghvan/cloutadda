"use client";

import "./hero/hero.css";
import { HeroHeadline } from "./hero/HeroHeadline";
import { HeroActions } from "./hero/HeroActions";
import { HeroConversationStage } from "./hero/HeroConversationStage";
import { HeroServicesTicker } from "./hero/HeroServicesTicker";

export function HeroSection() {
  return (
    <section
      className="bg-[#F4F4F4] pt-4 pb-8 sm:pt-5 sm:pb-12"
      aria-label="Clout Adda — Make Your Brand Part Of Culture"
    >
      <div className="hero-shell">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#050505] text-white px-6 py-8 sm:px-11 sm:py-10 lg:px-14 lg:py-11 lg:min-h-[630px] flex flex-col justify-between shadow-[0_24px_64px_rgba(0,0,0,0.16)]">
          {/* Restrained Single Pink Ambient Glow Anchoring the Visual Object */}
          <div
            className="pointer-events-none absolute top-1/2 right-[-6%] -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-[#F21B64]/16 blur-3xl"
            aria-hidden="true"
          />

          {/* Main Asymmetric Art-Directed Composition */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center my-auto">
            {/* Left Typography First (~54% Desktop Visual Weight) */}
            <div className="lg:col-span-7 space-y-8">
              <HeroHeadline />
              <HeroActions />
            </div>

            {/* Right Signature Creative Object: THE GROUP CHAT DROP (~46% Stage) */}
            <div className="lg:col-span-5 relative">
              <HeroConversationStage />
            </div>
          </div>

          {/* Single Clean Typographic Services Ticker */}
          <HeroServicesTicker />
        </div>
      </div>
    </section>
  );
}
