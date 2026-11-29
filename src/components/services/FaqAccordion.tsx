"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { MEME_MARKETING_FAQS } from "@/data/servicesData";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items = MEME_MARKETING_FAQS }: { items?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden bg-white ${
              isOpen ? "border-[#E91E63]" : "border-[#E3E3E3] hover:border-[#050505]/30"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus-visible:outline-none"
              aria-expanded={isOpen}
            >
              <span className="font-display font-bold text-base sm:text-lg text-[#050505]">
                {item.question}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                  isOpen
                    ? "rotate-180 bg-[#E91E63] text-white"
                    : "bg-[#F4F4F4] text-[#050505]"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-0 border-t border-[#E3E3E3]">
                <p className="text-sm sm:text-base text-[#666666] leading-relaxed pt-4">
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
