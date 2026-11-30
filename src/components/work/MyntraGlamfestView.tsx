"use client";

import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { CaseStudyDetailLayout } from "./CaseStudyDetailLayout";

export function MyntraGlamfestView() {
  const study = PORTFOLIO_LIST[3]!;
  const related = PORTFOLIO_LIST.filter((p) => p.id !== study.id).slice(0, 2);

  return (
    <CaseStudyDetailLayout
      study={study}
      related={related}
      rosterTitle="Headline Performer"
      thematicNote="Youth fashion and live concert experience executed in collaboration with Myntra."
    />
  );
}
