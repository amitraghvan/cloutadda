"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloutAddaLogo } from "./CloutAddaLogo";
import { SERVICES_LIST } from "@/data/servicesData";
import { COMPANY_INFO } from "@/data/companyData";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

const SERVICE_ACCENT_DOTS: Record<string, string> = {
  "social-media-marketing": "bg-[#E91E63]",
  "pr-meme-marketing": "bg-[#25E6C1]",
  "influencer-marketing": "bg-[#FFDB38]",
  "social-events-marketing": "bg-[#050505]",
  podcasting: "bg-[#E91E63]",
};

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  const currentPath = pathname || "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [currentPath]);

  const isActive = (href: string) =>
    href === "/" ? currentPath === "/" : currentPath.startsWith(href);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: MOTION_EASE }}
      className={`sticky top-0 left-0 right-0 z-50 bg-white border-b border-[#E3E3E3] transition-shadow duration-200 ${
        scrolled ? "shadow-[0_6px_24px_rgba(0,0,0,0.06)]" : ""
      }`}
    >
      <div className="page-shell flex h-[78px] items-center justify-between gap-4">
        <CloutAddaLogo variant="light" />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main Navigation">
          {NAV_LINKS.slice(0, 2).map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 rounded-full text-[15px] font-semibold transition-colors duration-200 ${
                  active ? "text-[#050505]" : "text-[#666666] hover:text-[#050505]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                    className="absolute inset-0 rounded-full bg-[#F4F4F4] -z-10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}

          {/* Services Dropdown */}
          <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E91E63] cursor-pointer ${
                isActive("/services") ? "text-[#050505]" : "text-[#666666] hover:text-[#050505]"
              }`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              {isActive("/services") && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                  className="absolute inset-0 rounded-full bg-[#F4F4F4] -z-10"
                />
              )}
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-[#E91E63]" : "text-[#666666]"
                }`}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: MOTION_EASE }}
                  className="absolute top-full left-1/2 pt-2 -translate-x-1/2 w-[356px]"
                >
                  <div className="rounded-3xl border border-[#E3E3E3] bg-white p-3 shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
                    <div className="mb-2 px-3 py-1.5 border-b border-[#E3E3E3] flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#888888]">Our Services</span>
                      <Link
                        href="/services"
                        className="text-xs font-semibold text-[#E91E63] hover:underline"
                      >
                        View All ↗
                      </Link>
                    </div>
                    <div className="space-y-1">
                      {SERVICES_LIST.map((srv) => (
                        <Link
                          key={srv.id}
                          href={`/services/${srv.slug}`}
                          className={`group flex items-start gap-3 rounded-2xl p-2.5 transition-colors hover:bg-[#F4F4F4] ${
                            currentPath === `/services/${srv.slug}` ? "bg-[#F4F4F4]" : ""
                          }`}
                        >
                          <span
                            className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${
                              SERVICE_ACCENT_DOTS[srv.id] ?? "bg-[#E91E63]"
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-bold text-[#050505] group-hover:text-[#E91E63] flex items-center justify-between transition-colors">
                              <span>{srv.title}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </div>
                            <p className="mt-0.5 line-clamp-1 text-xs text-[#666666]">
                              {srv.shortDescription}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.slice(2).map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 rounded-full text-[15px] font-semibold transition-colors duration-200 ${
                  active ? "text-[#050505]" : "text-[#666666] hover:text-[#050505]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                    className="absolute inset-0 rounded-full bg-[#F4F4F4] -z-10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Primary Black Pill CTA */}
        <div className="hidden items-center md:flex">
          <Link
            href="/contact"
            className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#050505] pl-5 pr-2 text-xs font-semibold tracking-wide text-white shadow-[0_6px_18px_rgba(5,5,5,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1a1a1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E91E63]"
          >
            <span>LET&apos;S TALK</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#050505] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E3E3E3] bg-[#F4F4F4] text-[#050505] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E91E63]"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className="fixed inset-x-0 top-[79px] bottom-0 z-40 flex flex-col justify-between bg-white px-5 py-7 md:hidden overflow-y-auto border-t border-[#E3E3E3]"
          >
            <div className="space-y-5">
              <Link
                href="/"
                className={`block font-display text-2xl font-extrabold tracking-tight ${
                  currentPath === "/" ? "text-[#E91E63]" : "text-[#050505]"
                }`}
              >
                Home
              </Link>

              <Link
                href="/about"
                className={`block font-display text-2xl font-extrabold tracking-tight ${
                  currentPath === "/about" ? "text-[#E91E63]" : "text-[#050505]"
                }`}
              >
                About
              </Link>

              <div className="space-y-3 rounded-3xl bg-[#F4F4F4] p-4">
                <div className="flex items-center justify-between">
                  <Link
                    href="/services"
                    className="font-display text-lg font-extrabold text-[#050505] hover:text-[#E91E63]"
                  >
                    Services
                  </Link>
                  <Link href="/services" className="text-xs font-semibold text-[#E91E63]">
                    Overview ↗
                  </Link>
                </div>
                <div className="space-y-2 pt-1">
                  {SERVICES_LIST.map((srv) => (
                    <Link
                      key={srv.id}
                      href={`/services/${srv.slug}`}
                      className="flex items-center gap-2.5 py-1.5 text-sm font-medium text-[#666666] hover:text-[#050505]"
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                          SERVICE_ACCENT_DOTS[srv.id] ?? "bg-[#E91E63]"
                        }`}
                      />
                      <span>{srv.title}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/work"
                className={`block font-display text-2xl font-extrabold tracking-tight ${
                  currentPath.startsWith("/work") ? "text-[#E91E63]" : "text-[#050505]"
                }`}
              >
                Work
              </Link>

              <Link
                href="/contact"
                className={`block font-display text-2xl font-extrabold tracking-tight ${
                  currentPath === "/contact" ? "text-[#E91E63]" : "text-[#050505]"
                }`}
              >
                Contact
              </Link>
            </div>

            <div className="pt-6 border-t border-[#E3E3E3] space-y-3">
              <Link
                href="/contact"
                className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#050505] text-sm font-semibold text-white transition-colors hover:bg-[#E91E63]"
              >
                <span>LET&apos;S TALK</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-center text-xs text-[#888888]">{COMPANY_INFO.generalEmail}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
