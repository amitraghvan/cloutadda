"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { EVENT_TYPES } from "@/data/servicesData";

export function EventTypeSelector() {
  const [selectedEvent, setSelectedEvent] = useState(EVENT_TYPES[0]!);

  return (
    <div className="rounded-[28px] border border-[#E3E3E3] bg-white p-7 sm:p-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3E3E3] pb-6 mb-7">
        <div>
          <span className="inline-block rounded-full bg-[#25E6C1]/20 px-3 py-1 text-xs font-semibold text-[#050505]">
            Experiential Formats
          </span>
          <h3 className="mt-2.5 text-card-display text-[#050505]">Event Format Explorer</h3>
        </div>
        <p className="text-sm text-[#666666] max-w-sm">
          Explore how we design on-ground energy and digital amplification by event type.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-7">
        {EVENT_TYPES.map((evt) => {
          const isSelected = selectedEvent.id === evt.id;
          return (
            <button
              key={evt.id}
              type="button"
              onClick={() => setSelectedEvent(evt)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                isSelected
                  ? "bg-[#E91E63] text-white"
                  : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
              }`}
            >
              {evt.title}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#F4F4F4] border border-[#E3E3E3] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E3E3E3] pb-4 gap-2">
          <div className="font-display text-2xl font-bold text-[#050505]">
            {selectedEvent.title}
          </div>
          <span className="text-xs font-bold text-[#E91E63]">{selectedEvent.highlight}</span>
        </div>

        <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
          <span className="text-xs font-bold text-[#858585] block mb-1">Focus &amp; Scale</span>
          <p className="text-sm text-[#050505] font-medium">{selectedEvent.focus}</p>
        </div>

        <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
          <span className="text-xs font-bold text-[#E91E63] block mb-1">Strategy</span>
          <p className="text-sm text-[#666666] leading-relaxed">{selectedEvent.strategy}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {selectedEvent.deliverables.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E3E3E3] px-3.5 py-1.5 text-xs font-semibold text-[#050505]"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-[#25E6C1]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
