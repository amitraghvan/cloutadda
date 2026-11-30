"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { EVENT_TYPES } from "@/data/servicesData";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

export function EventTypeSelector() {
  const [selectedEvent, setSelectedEvent] = useState(EVENT_TYPES[0]!);

  return (
    <div className="rounded-[28px] border border-[#E3E3E3] bg-white p-7 sm:p-10 shadow-[0_8px_28px_rgba(0,0,0,0.04)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3E3E3] pb-6 mb-7">
        <div>
          <span className="inline-block rounded-full bg-[#BDF8EB] px-3.5 py-1 text-xs font-bold text-[#050505]">
            Experiential Formats
          </span>
          <h3 className="mt-2.5 text-card-display text-[#050505]">Event Format Explorer</h3>
        </div>
        <p className="text-sm text-[#666666] max-w-sm">
          Explore how we design on-ground energy and digital amplification by event type.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-7" role="tablist" aria-label="Event formats">
        {EVENT_TYPES.map((evt) => {
          const isSelected = selectedEvent.id === evt.id;
          return (
            <button
              key={evt.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedEvent(evt)}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                isSelected ? "text-white" : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="event-type-tab"
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                  className="absolute inset-0 rounded-full bg-[#E91E63]"
                />
              )}
              <span className="relative z-10">{evt.title}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedEvent.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: MOTION_EASE }}
          className="rounded-2xl bg-[#F4F4F4] border border-[#E3E3E3] p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E3E3E3] pb-4 gap-2">
            <div className="font-display text-2xl font-bold text-[#050505]">
              {selectedEvent.title}
            </div>
            <span className="text-xs font-bold text-[#E91E63]">{selectedEvent.highlight}</span>
          </div>

          <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
            <span className="text-xs font-bold text-[#888888] block mb-1">Focus &amp; Scale</span>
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
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
