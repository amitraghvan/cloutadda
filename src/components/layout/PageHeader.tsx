import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { BreadcrumbNav } from "@/components/seo/BreadcrumbNav";
import type { BreadcrumbItem } from "@/lib/structured-data";

interface PageHeaderProps {
  badge?: string;
  number?: string;
  title: string | ReactNode;
  accentWord?: string;
  italicWord?: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  breadcrumbs?: BreadcrumbItem[];
  accentColor?: "pink" | "cyan" | "yellow" | "dark";
  highlights?: string[];
  ctaHref?: string;
  ctaLabel?: string;
  stickerNote?: string;
  visual?: ReactNode;
}

const ACCENT_MAP = {
  pink: {
    pill: "bg-[#F8D1E0] text-[#050505]",
    dot: "bg-[#E91E63]",
    word: "text-[#E91E63]",
    panel: "bg-[#F8D1E0]/55",
  },
  cyan: {
    pill: "bg-[#BDF8EB] text-[#050505]",
    dot: "bg-[#050505]",
    word: "text-[#050505] underline decoration-[#25E6C1] decoration-4 underline-offset-8",
    panel: "bg-[#BDF8EB]/55",
  },
  yellow: {
    pill: "bg-[#FFF2BF] text-[#050505]",
    dot: "bg-[#050505]",
    word: "text-[#050505] underline decoration-[#FFDB38] decoration-4 underline-offset-8",
    panel: "bg-[#FFF2BF]/65",
  },
  dark: {
    pill: "bg-[#F4F4F4] text-[#050505]",
    dot: "bg-[#E91E63]",
    word: "text-[#E91E63]",
    panel: "bg-[#050505] text-white",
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
  breadcrumbs,
  accentColor = "pink",
  highlights,
  ctaHref,
  ctaLabel,
  stickerNote,
  visual,
}: PageHeaderProps) {
  const highlighted = accentWord ?? italicWord;
  const styles = ACCENT_MAP[accentColor];
  const hasRightPanel = !!(highlights?.length || visual);
  const isDarkPanel = accentColor === "dark";

  return (
    <section className="pt-6 pb-8 md:pt-10 md:pb-12 bg-[#F4F4F4]">
      <div className="page-shell">
        <div className="rounded-[28px] sm:rounded-[34px] bg-white border border-[#E3E3E3] p-6 sm:p-10 lg:p-12 relative overflow-hidden shadow-[0_8px_28px_rgba(0,0,0,0.04)]">
          {/* Playful Restrained Corner Accents */}
          <div
            className="pointer-events-none absolute -top-16 -right-14 h-44 w-44 rounded-full bg-[#F8D1E0]/55"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-14 right-24 h-28 w-28 rounded-full bg-[#BDF8EB]/55"
            aria-hidden="true"
          />

          <div
            className={`relative z-10 grid grid-cols-1 gap-8 items-center ${
              hasRightPanel ? "lg:grid-cols-12" : ""
            }`}
          >
            <div className={hasRightPanel ? "lg:col-span-7" : "max-w-4xl"}>
              {(backHref || (breadcrumbs && breadcrumbs.length > 0)) && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  {backHref ? (
                    <Link
                      href={backHref}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E3E3E3] bg-[#F4F4F4] px-4 py-1.5 text-xs font-semibold text-[#050505] hover:border-[#050505] transition-colors group"
                    >
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 text-[#E91E63]" />
                      <span>{backLabel}</span>
                    </Link>
                  ) : (
                    <span />
                  )}
                  {breadcrumbs && breadcrumbs.length > 0 && <BreadcrumbNav items={breadcrumbs} />}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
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
                {stickerNote && (
                  <span className="font-handwritten text-xl text-[#E91E63]">{stickerNote}</span>
                )}
              </div>

              <h1 className="mt-5 text-service-hero text-[#050505]">
                {title}
                {highlighted && (
                  <>
                    {" "}
                    <span className={styles.word}>{highlighted}</span>
                  </>
                )}
              </h1>

              <p className="mt-4 text-body-copy text-[#666666] max-w-2xl">{description}</p>

              {ctaHref && ctaLabel && (
                <div className="mt-6">
                  <ActionButton href={ctaHref} variant="primary" size="md">
                    {ctaLabel}
                  </ActionButton>
                </div>
              )}
            </div>

            {hasRightPanel && (
              <div className="lg:col-span-5">
                <div
                  className={`rounded-[24px] p-6 sm:p-7 space-y-4 border ${
                    isDarkPanel
                      ? "bg-[#050505] text-white border-transparent"
                      : `${styles.panel} border-[#050505]/10 text-[#050505]`
                  }`}
                >
                  {visual && <div className="flex justify-end">{visual}</div>}

                  {highlights && highlights.length > 0 && (
                    <div className="space-y-2.5">
                      <div
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isDarkPanel ? "text-white/60" : "text-[#050505]/65"
                        }`}
                      >
                        Practice Focus
                      </div>
                      {highlights.map((item) => (
                        <div key={item} className="flex items-start gap-2.5 text-sm font-semibold">
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 mt-0.5 ${
                              isDarkPanel ? "text-[#25E6C1]" : "text-[#E91E63]"
                            }`}
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
