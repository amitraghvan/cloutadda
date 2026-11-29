const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand",
    description: "Discover the brand, audience, objectives and challenges.",
    badge: "bg-[#E91E63] text-white",
    accent: "#E91E63",
  },
  {
    step: "02",
    title: "Plan",
    description: "Develop campaign direction, creative strategy and execution plans.",
    badge: "bg-[#25E6C1] text-[#050505]",
    accent: "#25E6C1",
  },
  {
    step: "03",
    title: "Create & Execute",
    description: "Coordinate creators, content, PR, campaigns and experiences.",
    badge: "bg-[#FFDB38] text-[#050505]",
    accent: "#FFDB38",
  },
  {
    step: "04",
    title: "Review & Improve",
    description: "Evaluate performance, audience response and campaign outcomes.",
    badge: "bg-white text-[#050505]",
    accent: "#FFFFFF",
  },
];

export function HowWeWorkSection() {
  return (
    <section className="py-12 sm:py-16 bg-[#F4F4F4]">
      <div className="page-shell">
        <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-[#050505] text-white px-6 py-12 sm:px-12 sm:py-16">
          {/* Subtle decorative radial accent */}
          <div
            className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#E91E63]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto text-center mb-10 sm:mb-12 space-y-3">
            <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white">
              Our Process
            </span>
            <h2 className="text-section-display text-white">From First Idea to Real Impact.</h2>
            <p className="text-body-copy text-white/70">
              A clear, collaborative four-step process engineered for cultural relevance.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[24px] border border-white/10 bg-white/[0.06] p-6 sm:p-7 flex flex-col justify-between min-h-[220px] transition-colors hover:border-white/25"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-9 w-12 items-center justify-center rounded-full font-display text-xs font-extrabold ${item.badge}`}
                  >
                    {item.step}
                  </span>
                  <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
                    <circle cx="16" cy="16" r="12" stroke={item.accent} strokeWidth="2" strokeDasharray="4 3" />
                    <circle cx="16" cy="16" r="4" fill={item.accent} />
                  </svg>
                </div>

                <div className="mt-8 space-y-2">
                  <h3 className="font-display text-2xl font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-white/75 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
