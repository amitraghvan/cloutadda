import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on Clout Adda.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[75vh] items-center justify-center px-4 py-20 bg-[#F4F4F4]">
      <div className="relative z-10 max-w-lg w-full rounded-[32px] bg-white border border-[#E3E3E3] p-10 sm:p-14 text-center shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#E91E63]/10 px-4 py-1.5 text-xs font-semibold text-[#E91E63]">
          <span className="h-2 w-2 rounded-full bg-[#E91E63]" />
          <span>404 · Not Found</span>
        </div>

        <h1 className="mt-6 font-display text-7xl sm:text-8xl font-extrabold tracking-tight text-[#050505]">
          404
        </h1>

        <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#050505]">
          This page doesn&apos;t exist.
        </h2>

        <p className="mt-3 text-sm sm:text-base text-[#666666] leading-relaxed">
          The page you&apos;re looking for may have moved or the URL might be mistyped.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-[#050505] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#E91E63]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
