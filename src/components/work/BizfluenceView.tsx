"use client";

import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { CaseStudyDetailLayout } from "./CaseStudyDetailLayout";

export function BizfluenceView() {
  const study = PORTFOLIO_LIST[2]!;
  const related = PORTFOLIO_LIST.filter((p) => p.id !== study.id).slice(0, 2);

  return (
    <CaseStudyDetailLayout
      study={study}
      related={related}
      rosterTitle="Confirmed Speakers"
      rosterSubtitle="Startup founders, CXOs, and senior media leaders."
      thematicNote="Focus: Direct-to-consumer retail, venture building, and media evolution."
    />
  );
}
