"use client";

import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { CaseStudyDetailLayout } from "./CaseStudyDetailLayout";

export function InstaConfluenceView() {
  const study = PORTFOLIO_LIST[1]!;
  const related = PORTFOLIO_LIST.filter((p) => p.id !== study.id).slice(0, 2);

  return (
    <CaseStudyDetailLayout
      study={study}
      related={related}
      rosterTitle="Featured Voices"
      rosterSubtitle="Digital storytellers, video creators, and social media strategists."
      thematicNote="Documented campus forum dedicated to the modern creator economy."
    />
  );
}
