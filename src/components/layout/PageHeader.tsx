import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

interface PageHeaderProps {
  badge?: string;
  number?: string;
  title: string | ReactNode;
  accentWord?: string;
  italicWord?: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  accentColor?: "pink" | "cyan" | "yellow" | "dark";
}

const ACCENT_MAP = {
  pink: {
    pill: "bg-[#F8D1E0] text-[#050505]",
    dot: "bg-[#E91E63]",
    word: "text-[#E91E63]",
  },
  cyan: {
    pill: "bg-[#BDF8EB] text-[#050505]",
    dot: "bg-[#050505]",
    word: "text-[#050505] underline decoration-[#25E6C1] decoration-4 underline-offset-8",
  },
  yellow: {
    pill: "bg-[#FFF2BF] text-[#050505]",
    dot: "bg-[#050505]",
    word: "text-[#050505] underline decoration-[#FFDB38] decoration-4 underline-offset-8",
  },
  dark: {
    pill: "bg-[#F4F4F4] text-[#050505]",
    dot: "bg-[#E91E63]",
    word: "text-[#E91E63]",
  },
};

export function PageHeader({
  badge = "CLOUT ADDA®",
  number,
  title,
  accentWord,
  italicWord,
  description,
  backHref,
  backLabel = "Back",
  accentColor = "pink",
}: PageHeaderProps) {
  const highlighted = accentWord ?? italicWord;
  const styles = ACCENT_MAP[accentColor];

  return (
    <section className="pt-8 pb-8 md:pt-12 md:pb-12 bg-[#F4F4F4]">
      <div className="page-shell">
        <div className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#E3E3E3] p-7 sm:p-12 lg:p-14 relative overflow-hidden shadow-[0_8px_28px_rgba(0,0,0,0.04)]">
          {/* Playful Pastel Corner Shapes */}
          <div
            className="pointer-events-none absolute -top-16 -right-12 h-44 w-44 rounded-full bg-[#F8D1E0]/70"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-12 right-24 h-28 w-28 rounded-full bg-[#BDF8EB]/70"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-4xl">
            {backHref && (
              <div className="mb-6">
                <Link
                  href={backHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E3E3E3] bg-[#F4F4F4] px-4 py-1.5 text-xs font-semibold text-[#050505] hover:border-[#050505] transition-colors group"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 text-[#E91E63]" />
                  <span>{backLabel}</span>
                </Link>
              </div>
            )}

            <div className="flex items-center gap-2.5">
              {number && (
                <span className="inline-flex h-7 items-center rounded-full bg-[#050505] px-3 text-xs font-bold text-white">
                  {number}
                </span>
              )}
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold ${styles.pill}`}
              >
                <span className={`h-2 w-2 rounded-full ${styles.dot}`} />
                <span>{badge}</span>
              </span>
            </div>

            <h1 className="mt-5 text-section-display text-[#050505]">
              {title}
              {highlighted && (
                <>
                  {" "}
                  <span className={styles.word}>{highlighted}</span>
                </>
              )}
            </h1>

            <p className="mt-4 text-body-copy text-[#666666] max-w-2xl">{description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
