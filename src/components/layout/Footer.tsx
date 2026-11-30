import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { CloutAddaLogo } from "./CloutAddaLogo";
import { COMPANY_INFO } from "@/data/companyData";
import { SERVICES_LIST } from "@/data/servicesData";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F4F4F4] pt-4 pb-6 px-3 sm:px-6">
      <div className="page-shell !px-0">
        <Reveal variant="fade-up">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#050505] text-white px-6 py-12 sm:px-12 sm:py-16">
            {/* Restrained Bottom Radial Gradient Glow (Pink -> Orange -> Yellow) */}
            <div
              className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 h-64 w-[80%] rounded-full opacity-22 blur-3xl"
              style={{
                background:
                  "radial-gradient(ellipse at center, #E91E63 0%, #FF6B35 45%, #FFDB38 85%, transparent 100%)",
              }}
              aria-hidden="true"
            />

            {/* Main Columns */}
            <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-white/10">
              {/* Col 1: Agency */}
              <div className="lg:col-span-4 space-y-5">
                <CloutAddaLogo variant="dark" />
                <p className="text-sm text-white/70 leading-relaxed max-w-sm">
                  Clout Adda is a culture-driven creative agency connecting brands with modern
                  audiences through social media, creators, PR, memes, podcasts, and live
                  experiences.
                </p>
                <div className="pt-1">
                  <a
                    href={`mailto:${COMPANY_INFO.generalEmail}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-white hover:border-[#25E6C1] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#25E6C1]" />
                    <span>{COMPANY_INFO.generalEmail}</span>
                  </a>
                </div>
              </div>

              {/* Col 2: Services */}
              <div className="lg:col-span-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">
                  Services
                </h3>
                <ul className="space-y-2.5 text-sm text-white/75">
                  {SERVICES_LIST.map((srv) => (
                    <li key={srv.id}>
                      <Link
                        href={`/services/${srv.slug}`}
                        className="hover:text-[#25E6C1] transition-colors"
                      >
                        {srv.title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/services"
                      className="text-[#E91E63] font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <span>All Services</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 3: Explore */}
              <div className="lg:col-span-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">
                  Explore
                </h3>
                <ul className="space-y-2.5 text-sm text-white/75">
                  <li>
                    <Link href="/" className="hover:text-white transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-white transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/work" className="hover:text-white transition-colors">
                      Work
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-white transition-colors">
                      Contact
                    </Link>
                  </li>
                  {PORTFOLIO_LIST.slice(0, 3).map((proj) => (
                    <li key={proj.id}>
                      <Link
                        href={`/work/${proj.slug}`}
                        className="text-white/55 hover:text-[#FFDB38] transition-colors text-xs block truncate"
                      >
                        {proj.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 4: Direct Leadership */}
              <div className="lg:col-span-3 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">
                  Direct Contact
                </h3>
                {COMPANY_INFO.contacts.map((contact) => (
                  <div
                    key={contact.name}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 space-y-1.5"
                  >
                    <div className="text-sm font-bold text-white">{contact.name}</div>
                    <div className="text-xs text-white/60">{contact.role}</div>
                    <div className="pt-1 flex flex-col gap-1 text-xs">
                      <a
                        href={`mailto:${contact.email}`}
                        className="inline-flex items-center gap-1.5 text-[#F8D1E0] hover:text-[#E91E63] transition-colors"
                      >
                        <Mail className="h-3 w-3 shrink-0" />
                        <span>{contact.email}</span>
                      </a>
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors"
                      >
                        <Phone className="h-3 w-3 shrink-0" />
                        <span>{contact.phone}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Legal Bar */}
            <div className="relative z-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
              <p>
                © {currentYear} {COMPANY_INFO.name}®. All rights reserved.
              </p>
              <p className="font-medium text-white/70">{COMPANY_INFO.tagline}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
