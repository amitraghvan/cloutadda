"use client";

import { X } from "lucide-react";

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  caption?: string;
}

export function LightboxModal({ isOpen, onClose, imageUrl, caption }: LightboxModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/85 p-4 backdrop-blur-md transition-opacity"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#050505] text-white hover:bg-[#E91E63] transition-colors"
          aria-label="Close image preview"
        >
          <X className="h-5 w-5" />
        </button>

        <img
          src={imageUrl}
          alt={caption || "Expanded image preview"}
          className="max-h-[80vh] w-auto object-contain mx-auto bg-[#050505]"
        />

        {caption && (
          <div className="border-t border-[#E3E3E3] bg-white px-6 py-4 text-center text-sm font-medium text-[#050505]">
            {caption}
          </div>
        )}
      </div>
    </div>
  );
}
