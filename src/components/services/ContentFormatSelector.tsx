"use client";

import { useState } from "react";
import { SOCIAL_CONTENT_FORMATS } from "@/data/servicesData";

export function ContentFormatSelector() {
  const [selectedFormat, setSelectedFormat] = useState(SOCIAL_CONTENT_FORMATS[0]!);

  return (
    <div className="rounded-[28px] border border-[#E3E3E3] bg-white p-7 sm:p-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3E3E3] pb-6 mb-7">
        <div>
          <span className="inline-block rounded-full bg-[#E91E63]/10 px-3 py-1 text-xs font-semibold text-[#E91E63]">
            Interactive Explorer
          </span>
          <h3 className="mt-2.5 text-card-display text-[#050505]">Content Format Explorer</h3>
        </div>
        <p className="text-sm text-[#666666] max-w-sm">
          Select a format to see how we tailor hooks and storytelling per platform.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-7">
        {SOCIAL_CONTENT_FORMATS.map((fmt) => {
          const isSelected = selectedFormat.id === fmt.id;
          return (
            <button
              key={fmt.id}
              type="button"
              onClick={() => setSelectedFormat(fmt)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                isSelected
                  ? "bg-[#E91E63] text-white"
                  : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
              }`}
            >
              {fmt.title}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#F4F4F4] border border-[#E3E3E3] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E3E3] pb-4">
          <span className="text-xs font-bold text-[#E91E63]">{selectedFormat.platform}</span>
          <div className="flex flex-wrap gap-1.5">
            {selectedFormat.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white border border-[#E3E3E3] px-3 py-1 text-[11px] font-medium text-[#666666]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <h4 className="font-display text-2xl sm:text-3xl font-bold text-[#050505]">
          &ldquo;{selectedFormat.headline}&rdquo;
        </h4>

        <p className="text-sm sm:text-base text-[#666666] leading-relaxed max-w-2xl">
          {selectedFormat.description}
        </p>

        <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
          <div className="text-xs font-bold text-[#050505] mb-1">Creative Direction</div>
          <p className="text-sm text-[#666666]">{selectedFormat.exampleAngle}</p>
        </div>
      </div>
    </div>
  );
}
