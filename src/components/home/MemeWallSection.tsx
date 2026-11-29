"use client";

import { useState } from "react";
import { RefreshCw, Copy, Check, Share2, Maximize2, X, Sparkles } from "lucide-react";
import { CLOUT_MEMES, type MemeItem } from "@/data/memesData";

export function MemeWallSection() {
  const [activeMeme, setActiveMeme] = useState<MemeItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [spotlightMeme, setSpotlightMeme] = useState<MemeItem>(CLOUT_MEMES[0]!);

  const handleRandomMeme = () => {
    const currentIndex = CLOUT_MEMES.findIndex((m) => m.id === spotlightMeme.id);
    let nextIndex = Math.floor(Math.random() * CLOUT_MEMES.length);
    if (nextIndex === currentIndex) {
      nextIndex = (currentIndex + 1) % CLOUT_MEMES.length;
    }
    const next = CLOUT_MEMES[nextIndex];
    if (next) setSpotlightMeme(next);
  };

  const handleCopyCaption = (meme: MemeItem, e?: React.MouseEvent) => {
    e?.stopPropagation();
    navigator.clipboard.writeText(`"${meme.topText} ${meme.bottomText}" — ${meme.caption}`);
    setCopiedId(meme.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleShare = async (meme: MemeItem, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Clout Adda Meme — ${meme.category}`,
          text: `"${meme.topText} ${meme.bottomText}" — ${meme.caption}`,
          url: window.location.href,
        });
      } catch {
        // Cancelled
      }
    } else {
      handleCopyCaption(meme);
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-[#F4F4F4]" aria-label="Meme Concepts Wall">
      <div className="page-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#FFF2BF] px-3.5 py-1 text-xs font-bold text-[#050505]">
              Illustrative Concepts
            </span>
            <h2 className="mt-3 text-section-display text-[#050505]">
              We Get the Group Chat.
            </h2>
            <p className="mt-2 text-body-copy text-[#666666] max-w-xl">
              Original typographic concepts exploring everyday brand and audience tensions.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRandomMeme}
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#050505] px-5 py-3 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Another Concept</span>
          </button>
        </div>

        {/* Spotlight Meme Card */}
        <div className="mb-8 rounded-[28px] bg-[#050505] text-white p-7 sm:p-10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFDB38]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Spotlight Concept</span>
            </span>
            <span className="text-xs font-medium text-white/60">{spotlightMeme.badge}</span>
          </div>

          <div className="py-4 text-center max-w-3xl mx-auto space-y-4">
            <div className="font-display text-2xl sm:text-3xl font-bold text-white/80">
              &ldquo;{spotlightMeme.topText}&rdquo;
            </div>
            <div className="h-0.5 w-14 bg-[#E91E63] mx-auto" />
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#25E6C1]">
              &ldquo;{spotlightMeme.bottomText}&rdquo;
            </div>
          </div>

          <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-white/70 max-w-xl">{spotlightMeme.caption}</p>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={(e) => handleCopyCaption(spotlightMeme, e)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                {copiedId === spotlightMeme.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#25E6C1]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={(e) => handleShare(spotlightMeme, e)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E91E63] px-4 py-2 text-xs font-semibold text-white hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Concept Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {CLOUT_MEMES.slice(0, 4).map((meme, idx) => (
            <button
              key={meme.id}
              type="button"
              onClick={() => setActiveMeme(meme)}
              className={`group studio-card text-left rounded-[24px] border p-6 flex flex-col justify-between min-h-[240px] cursor-pointer ${
                idx === 0
                  ? "bg-[#F8D1E0] border-transparent"
                  : idx === 1
                    ? "bg-[#FFF2BF] border-transparent"
                    : idx === 2
                      ? "bg-[#BDF8EB] border-transparent"
                      : "bg-white border-[#E3E3E3]"
              }`}
            >
              <div>
                <span className="inline-block rounded-full bg-white/85 px-3 py-1 text-[11px] font-bold text-[#050505]">
                  {meme.category}
                </span>
                <div className="mt-4 space-y-2.5">
                  <p className="font-display text-base font-bold text-[#050505] leading-snug">
                    &ldquo;{meme.topText}&rdquo;
                  </p>
                  <p className="font-display text-base font-extrabold text-[#E91E63] leading-snug">
                    &ldquo;{meme.bottomText}&rdquo;
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#050505]/10 flex items-center justify-between text-xs font-semibold text-[#050505]">
                <span>Expand</span>
                <Maximize2 className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>

        <p className="mt-4 text-xs text-[#888888]">
          Note: These are illustrative agency concepts exploring brand-audience dynamics, not client
          deliverables.
        </p>
      </div>

      {/* Lightbox */}
      {activeMeme && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/85 p-4 backdrop-blur-md"
          onClick={() => setActiveMeme(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-[28px] bg-white p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveMeme(null)}
              aria-label="Close meme modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F4F4] text-[#050505] hover:bg-[#050505] hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded-full bg-[#F8D1E0] px-3 py-1 text-xs font-bold text-[#050505]">
              {activeMeme.badge}
            </span>

            <div className="py-5 border-y border-[#E3E3E3] space-y-3 text-center">
              <div className="font-display text-xl font-bold text-[#050505]">
                &ldquo;{activeMeme.topText}&rdquo;
              </div>
              <div className="font-display text-xl font-extrabold text-[#E91E63]">
                &ldquo;{activeMeme.bottomText}&rdquo;
              </div>
            </div>

            <p className="text-sm text-[#666666] leading-relaxed">{activeMeme.caption}</p>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleCopyCaption(activeMeme)}
                className="inline-flex items-center gap-2 rounded-full border border-[#E3E3E3] bg-[#F4F4F4] px-5 py-2.5 text-xs font-semibold text-[#050505]"
              >
                {copiedId === activeMeme.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E91E63]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Caption</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleShare(activeMeme)}
                className="inline-flex items-center gap-2 rounded-full bg-[#050505] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share Concept</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
