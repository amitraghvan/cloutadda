"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { CLOUT_CHECK_OPTIONS, type ChallengeOption } from "@/data/cloutCheckData";
import { ActionButton } from "@/components/ui/ActionButton";

export function CloutCheckSection() {
  const [selectedChallenge, setSelectedChallenge] = useState<ChallengeOption>(
    CLOUT_CHECK_OPTIONS[1] || CLOUT_CHECK_OPTIONS[0]!,
  );

  return (
    <section className="py-16 sm:py-24 bg-[#F4F4F4]" aria-label="Brand Diagnostic">
      <div className="page-shell">
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12 space-y-3">
          <span className="inline-flex items-center rounded-full bg-[#050505] px-4 py-1.5 text-xs font-semibold text-white">
            Brand Diagnostic
          </span>
          <h2 className="text-section-display text-[#050505]">
            What Does Your Brand Need Right Now?
          </h2>
          <p className="text-body-copy text-[#666666]">
            Select your current growth challenge to see our strategic diagnosis and recommended
            practice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Challenge Choices */}
          <div className="lg:col-span-6 space-y-3">
            {CLOUT_CHECK_OPTIONS.map((opt) => {
              const isSelected = selectedChallenge.id === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedChallenge(opt)}
                  className={`w-full text-left rounded-[22px] border p-5 transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? "border-[#050505] bg-[#050505] text-white shadow-[0_12px_28px_rgba(5,5,5,0.12)]"
                      : "border-[#E3E3E3] bg-white text-[#050505] hover:border-[#050505]"
                  }`}
                >
                  <span className="font-display text-base sm:text-lg font-bold">
                    {opt.question}
                  </span>
                  <CheckCircle2
                    className={`h-5 w-5 shrink-0 transition-opacity ${
                      isSelected ? "text-[#25E6C1] opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Recommendation Card */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] sm:rounded-[32px] border border-[#E3E3E3] bg-white p-7 sm:p-10 shadow-[0_8px_28px_rgba(0,0,0,0.05)] space-y-6">
              <div className="flex items-center justify-between border-b border-[#E3E3E3] pb-4">
                <span className="inline-flex rounded-full bg-[#F8D1E0] px-3.5 py-1 text-xs font-bold text-[#050505]">
                  Recommended Direction
                </span>
                <span className="font-handwritten text-xl text-[#E91E63]">Tailored fit ✦</span>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-xs font-semibold text-[#888888] block mb-1">
                    Selected Challenge
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#050505]">
                    &ldquo;{selectedChallenge.question}&rdquo;
                  </h3>
                </div>

                <div className="rounded-2xl bg-[#F4F4F4] p-5 space-y-2">
                  <span className="text-xs font-bold text-[#E91E63] block">Strategic Diagnosis</span>
                  <p className="text-sm sm:text-base text-[#050505] font-medium leading-relaxed">
                    {selectedChallenge.diagnosis}
                  </p>
                  <p className="text-sm text-[#666666] leading-relaxed pt-2 border-t border-[#E3E3E3]">
                    {selectedChallenge.detail}
                  </p>
                </div>
              </div>

              <div className="pt-2 space-y-4">
                <div>
                  <span className="text-xs font-semibold text-[#888888] block">
                    Recommended Practice
                  </span>
                  <div className="font-display text-2xl font-extrabold text-[#050505] mt-0.5">
                    {selectedChallenge.recommendedService}
                  </div>
                </div>

                <ActionButton
                  href={`/services/${selectedChallenge.serviceSlug}`}
                  variant="primary"
                  size="md"
                  className="w-full justify-between"
                >
                  {selectedChallenge.actionText.replace(" ↗", "")}
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
