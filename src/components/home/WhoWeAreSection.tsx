import { COMPANY_INFO } from "@/data/companyData";
import { ActionButton } from "@/components/ui/ActionButton";

const DISCIPLINES = ["Strategy", "Content", "Creators", "Culture", "Experiences"];

export function WhoWeAreSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#F4F4F4]" aria-label="Who We Are">
      <div className="page-shell">
        <div className="rounded-[32px] bg-white border border-[#E3E3E3] p-8 sm:p-12 lg:p-16 shadow-[0_8px_28px_rgba(0,0,0,0.04)]">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#050505] px-4 py-1.5 text-xs font-semibold text-white">
              Who We Are
            </span>

            <h2 className="text-section-display text-[#050505]">
              Culture Moves People. We Make Brands Part of It.
            </h2>

            <p className="text-body-copy text-[#666666] max-w-2xl mx-auto">
              {COMPANY_INFO.manifesto.copy}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 relative aspect-[16/10] rounded-[24px] overflow-hidden border border-[#E3E3E3]">
              <img
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"
                alt="Clout Adda live audience and cultural event"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-[#F4F4F4] p-7 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="font-handwritten text-2xl text-[#E91E63] block">
                  Five interconnected pillars
                </span>
                <h3 className="font-display text-2xl font-bold text-[#050505]">
                  Built Around Real Attention
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  We unite digital storytelling, vetted creators, internet culture, and live stages
                  under one coordinated direction.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {DISCIPLINES.map((item, idx) => (
                  <span
                    key={item}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                      idx === 0
                        ? "bg-[#F8D1E0] text-[#050505]"
                        : idx === 1
                          ? "bg-[#BDF8EB] text-[#050505]"
                          : idx === 2
                            ? "bg-[#FFF2BF] text-[#050505]"
                            : idx === 3
                              ? "bg-white text-[#050505] border border-[#E3E3E3]"
                              : "bg-[#050505] text-white"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <ActionButton href="/about" variant="primary" size="sm">
                About Clout Adda
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
