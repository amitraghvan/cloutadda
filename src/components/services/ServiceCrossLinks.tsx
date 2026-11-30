import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES_LIST } from "@/data/servicesData";
import { PORTFOLIO_LIST } from "@/data/portfolioData";

export function ServiceCrossLinks({
  currentSlug,
  featuredCaseStudySlugs = ["instaconfluence", "coke-studio-bharat"],
}: {
  currentSlug: string;
  featuredCaseStudySlugs?: string[];
}) {
  const siblingServices = SERVICES_LIST.filter((s) => s.slug !== currentSlug).slice(0, 3);
  const featuredWork = PORTFOLIO_LIST.filter((p) => featuredCaseStudySlugs.includes(p.slug));

  return (
    <section className="py-10 sm:py-14 bg-[#F4F4F4]" aria-label="Related Services and Case Studies">
      <div className="page-shell space-y-6">
        <div className="rounded-[28px] bg-white border border-[#E3E3E3] p-7 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-[#F4F4F4] px-3.5 py-1 text-xs font-semibold text-[#050505]">
                Explore More Capabilities
              </span>
              <h2 className="mt-2 text-card-display text-[#050505]">
                Connect This Practice Across Your Campaign.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E91E63] hover:underline"
            >
              <span>View All 5 Practices</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {siblingServices.map((srv) => (
              <Link
                key={srv.id}
                href={`/services/${srv.slug}`}
                className="group rounded-2xl border border-[#E3E3E3] bg-[#F4F4F4]/60 p-5 flex flex-col justify-between gap-3 hover:border-[#050505] hover:bg-white transition-colors"
              >
                <div>
                  <span className="text-xs font-bold text-[#E91E63]">{srv.number}</span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#050505] group-hover:text-[#E91E63] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#666666] leading-relaxed line-clamp-2">
                    {srv.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#050505]">
                  <span>Explore {srv.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          {featuredWork.length > 0 && (
            <div className="pt-5 border-t border-[#E3E3E3] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              <span className="font-semibold text-[#666666]">Documented Execution:</span>
              <div className="flex flex-wrap items-center gap-2.5">
                {featuredWork.map((proj) => (
                  <Link
                    key={proj.id}
                    href={`/work/${proj.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E3E3E3] bg-[#F4F4F4] px-3.5 py-1.5 text-xs font-semibold text-[#050505] hover:border-[#E91E63] hover:text-[#E91E63] transition-colors"
                  >
                    <span>{proj.title}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1 font-semibold text-[#E91E63] hover:underline px-2"
                >
                  <span>All Case Studies</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
