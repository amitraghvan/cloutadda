import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ActionButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "secondary" | "accent" | "white";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  showArrow?: boolean;
  className?: string;
}

const VARIANT_CLASSES = {
  primary:
    "bg-[#050505] text-white shadow-[0_8px_20px_rgba(5,5,5,0.14)] hover:bg-[#1a1a1a] hover:-translate-y-0.5",
  secondary:
    "bg-white text-[#050505] border border-[#E3E3E3] hover:border-[#050505] hover:-translate-y-0.5",
  accent:
    "bg-[#E91E63] text-white shadow-[0_8px_24px_rgba(233,30,99,0.24)] hover:bg-[#d11757] hover:-translate-y-0.5",
  white:
    "bg-white text-[#050505] shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:bg-[#FFDB38] hover:-translate-y-0.5",
};

const ICON_BADGE_CLASSES = {
  primary: "bg-white text-[#050505]",
  secondary: "bg-[#050505] text-white",
  accent: "bg-white text-[#050505]",
  white: "bg-[#050505] text-white",
};

const SIZE_CLASSES = {
  sm: "h-11 px-5 text-xs gap-2.5",
  md: "h-[52px] px-6 text-sm gap-3",
  lg: "h-[56px] px-7 text-sm gap-3",
};

export function ActionButton({
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  size = "md",
  children,
  showArrow = true,
  className = "",
}: ActionButtonProps) {
  const classes = cn(
    "group inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E91E63] disabled:opacity-50 cursor-pointer",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span
          className={cn(
            "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
            ICON_BADGE_CLASSES[variant],
          )}
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}
