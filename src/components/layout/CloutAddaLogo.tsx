import Link from "next/link";
import { cn } from "@/lib/utils";

interface CloutAddaLogoProps {
  className?: string;
  variant?: "light" | "dark";
}

export function CloutAddaLogo({ className = "", variant = "light" }: CloutAddaLogoProps) {
  const isDarkSurface = variant === "dark";

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 transition-opacity duration-200 hover:opacity-85",
        className,
      )}
      aria-label="CLOUT ADDA Homepage"
    >
      <div
        className={cn(
          "relative flex h-9 w-9 items-center justify-center rounded-xl text-xs font-extrabold tracking-tight transition-transform duration-200 group-hover:scale-105",
          isDarkSurface ? "bg-white text-[#050505]" : "bg-[#050505] text-white",
        )}
      >
        <span className="font-display">CA</span>
        <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#E91E63] ring-2 ring-white" />
      </div>
      <div className="flex flex-col text-left leading-none">
        <span
          className={cn(
            "font-display text-base font-extrabold tracking-tight uppercase",
            isDarkSurface ? "text-white" : "text-[#050505]",
          )}
        >
          CLOUT ADDA<span className="text-[#E91E63] ml-0.5 font-bold">®</span>
        </span>
        <span
          className={cn(
            "text-[11px] font-medium mt-0.5",
            isDarkSurface ? "text-white/60" : "text-[#666666]",
          )}
        >
          Creative Agency
        </span>
      </div>
    </Link>
  );
}
