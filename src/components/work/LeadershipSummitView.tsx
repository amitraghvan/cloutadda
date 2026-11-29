"use client";

import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { CaseStudyDetailLayout } from "./CaseStudyDetailLayout";

export function LeadershipSummitView() {
  const study = PORTFOLIO_LIST[0]!;
  const related = PORTFOLIO_LIST.filter((p) => p.id !== study.id).slice(0, 2);

  return (
    <CaseStudyDetailLayout
      study={study}
      related={related}
      rosterTitle="Speaker Roster"
      rosterSubtitle="Dignitaries, educators, policymakers, and thought leaders."
      thematicNote="Focus: Leadership, innovation, education, ethics, and nation-building."
    />
  );
}
