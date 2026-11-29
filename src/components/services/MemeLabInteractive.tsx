"use client";

import { useState } from "react";
import { Sparkles, Wand2 } from "lucide-react";
import { getMemeLabCreativeIdea } from "@/data/memesData";

export function MemeLabInteractive() {
  const [personality, setPersonality] = useState("Smart & witty");
  const [objective, setObjective] = useState("Brand awareness");
  const [audience, setAudience] = useState("Working professionals");

  const [generatedIdea, setGeneratedIdea] = useState(() =>
    getMemeLabCreativeIdea("Smart & witty", "Brand awareness", "Working professionals"),
  );

  const handleGenerate = () => {
    const result = getMemeLabCreativeIdea(personality, objective, audience);
    setGeneratedIdea(result);
  };

  const personalities = [
    "Funny & playful",
    "Smart & witty",
    "Premium & subtle",
    "Bold & expressive",
  ];

  const objectives = [
    "Brand awareness",
    "Product launch",
    "Engagement",
    "Event promotion",
    "Brand storytelling",
  ];

  const audiences = [
    "Students & young adults",
    "Working professionals",
    "Entrepreneurs",
    "General consumers",
  ];

  return (
    <div className="rounded-[28px] border border-[#E3E3E3] bg-white p-7 sm:p-10">
      <div className="border-b border-[#E3E3E3] pb-6 mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25E6C1]/20 px-3 py-1 text-xs font-semibold text-[#050505]">
            <Sparkles className="h-3.5 w-3.5 text-[#E91E63]" />
            <span>Interactive Concept Generator</span>
          </span>
          <h3 className="mt-2.5 text-card-display text-[#050505]">The Clout Meme Lab</h3>
        </div>
        <p className="text-sm text-[#666666] max-w-sm">
          Choose your brand personality, goal, and audience to preview a tailored meme direction.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#E91E63]">01. Brand Personality</div>
          <div className="space-y-2">
            {personalities.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPersonality(item)}
                className={`w-full text-left rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                  personality === item
                    ? "bg-[#050505] text-white"
                    : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#050505]">02. Campaign Objective</div>
          <div className="space-y-2">
            {objectives.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setObjective(item)}
                className={`w-full text-left rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                  objective === item
                    ? "bg-[#E91E63] text-white"
                    : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#050505]">03. Target Audience</div>
          <div className="space-y-2">
            {audiences.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setAudience(item)}
                className={`w-full text-left rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                  audience === item
                    ? "bg-[#25E6C1] text-[#050505]"
                    : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-8 text-center">
        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex items-center gap-2 rounded-full bg-[#E91E63] px-7 py-3 text-xs font-semibold text-white transition-all hover:bg-[#050505] active:scale-95"
        >
          <Wand2 className="h-4 w-4" />
          <span>Synthesize Angle</span>
        </button>
      </div>

      <div className="rounded-2xl bg-[#F4F4F4] border border-[#E3E3E3] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between border-b border-[#E3E3E3] pb-3 gap-2">
          <span className="text-xs font-bold text-[#E91E63]">Suggested Campaign Angle</span>
          <span className="text-xs font-medium text-[#666666]">
            {personality} · {objective} · {audience}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
            <span className="text-xs font-bold text-[#858585] block mb-1">Tone</span>
            <div className="text-sm font-semibold text-[#050505]">{generatedIdea.suggestedTone}</div>
          </div>
          <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
            <span className="text-xs font-bold text-[#858585] block mb-1">Format</span>
            <div className="text-sm font-semibold text-[#050505]">{generatedIdea.format}</div>
          </div>
        </div>

        <div className="rounded-xl bg-[#050505] text-white p-6">
          <span className="text-xs font-semibold text-[#FFDB38] block mb-2">
            Sample Headline Concept
          </span>
          <div className="font-display text-xl sm:text-2xl font-bold leading-snug">
            &ldquo;{generatedIdea.sampleHeadline}&rdquo;
          </div>
        </div>

        <p className="text-sm text-[#666666] leading-relaxed">{generatedIdea.explanation}</p>
      </div>
    </div>
  );
}
