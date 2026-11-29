"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Clout Adda Application Error:", error);
  }, [error]);

  return (
    <div className="relative flex min-h-[75vh] items-center justify-center px-4 py-20 bg-[#F4F4F4]">
      <div className="relative z-10 max-w-lg w-full rounded-[32px] bg-white border border-[#E3E3E3] p-10 sm:p-14 text-center shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFDB38]/30 px-4 py-1.5 text-xs font-semibold text-[#050505]">
          <span>Something went wrong</span>
        </div>

        <h1 className="mt-6 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#050505]">
          Unexpected Page Error
        </h1>

        <p className="mt-3 text-sm sm:text-base text-[#666666] leading-relaxed">
          An unexpected error occurred while loading this view. Try refreshing or return to the
          homepage.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="group inline-flex items-center gap-2 rounded-full bg-[#E91E63] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#050505]"
          >
            <RefreshCw className="h-4 w-4 transition-transform group-hover:rotate-180" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#E3E3E3] bg-[#F4F4F4] px-6 py-3 text-sm font-semibold text-[#050505] transition-colors hover:border-[#050505]"
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
