"use client";

import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { CaseStudyDetailLayout } from "./CaseStudyDetailLayout";

export function CokeStudioBharatView() {
  const study = PORTFOLIO_LIST[4]!;
  const related = PORTFOLIO_LIST.filter((p) => p.id !== study.id).slice(0, 2);

  return (
    <CaseStudyDetailLayout
      study={study}
      related={related}
      rosterTitle="Headline Artists"
      thematicNote="Brochure-documented stadium attendance of 30,000+ youth in collaboration with Coke Studio Bharat."
    />
  );
}
