"use client";

import { useState } from "react";
import { CREATOR_CATEGORIES } from "@/data/servicesData";

export function CreatorFitSelector() {
  const [selectedCategory, setSelectedCategory] = useState(CREATOR_CATEGORIES[0]!);

  return (
    <div className="rounded-[28px] border border-[#E3E3E3] bg-white p-7 sm:p-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3E3E3] pb-6 mb-7">
        <div>
          <span className="inline-block rounded-full bg-[#FFDB38]/30 px-3 py-1 text-xs font-semibold text-[#050505]">
            Creator Matrix
          </span>
          <h3 className="mt-2.5 text-card-display text-[#050505]">Creator Fit Selector</h3>
        </div>
        <p className="text-sm text-[#666666] max-w-sm">
          Choose a vertical to see our verified creator categories and collaboration approach.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-7">
        {CREATOR_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory.id === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                isSelected
                  ? "bg-[#050505] text-white"
                  : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#F4F4F4] border border-[#E3E3E3] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E3E3E3] pb-4 gap-3">
          <div className="font-display text-2xl font-bold text-[#050505]">
            {selectedCategory.name}
          </div>
          <span className="inline-flex self-start sm:self-auto rounded-full bg-[#FFDB38] px-3.5 py-1 text-xs font-bold text-[#050505]">
            {selectedCategory.stat}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
            <span className="text-xs font-bold text-[#858585] block mb-1">Ideal For</span>
            <p className="text-sm text-[#050505] font-medium">{selectedCategory.idealFor}</p>
          </div>
          <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
            <span className="text-xs font-bold text-[#858585] block mb-1">KPI Focus</span>
            <p className="text-sm text-[#050505] font-medium">{selectedCategory.kpiFocus}</p>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
          <div className="text-xs font-bold text-[#E91E63] mb-1">Campaign Approach</div>
          <p className="text-sm text-[#666666] leading-relaxed">{selectedCategory.approach}</p>
        </div>
      </div>
    </div>
  );
}
