export interface CreatorProfile {
  id: string;
  name: string;
  monogram: string;
  pastelBg: string;
  pastelHoverBg: string;
  category: string;
  audienceMetric: string;
  metricLabel: string;
  focus: string;
  summary: string;
  verified: boolean;
}

export const CREATORS_LIST: CreatorProfile[] = [
  {
    id: "yash-garg",
    name: "Yash Garg",
    monogram: "YG",
    pastelBg: "#F8D1E0",
    pastelHoverBg: "#F4C2D7",
    category: "Finance & Wealth Creation",
    audienceMetric: "500K+",
    metricLabel: "Engaged Audience",
    focus: "Stock markets, personal finance, investing psychology, fintech apps",
    summary:
      "Demystifying wealth building and market fundamentals for young professionals through disciplined, actionable financial commentary.",
    verified: true,
  },
  {
    id: "ayush-bhandari",
    name: "Ayush Bhandari",
    monogram: "AB",
    pastelBg: "#BDF8EB",
    pastelHoverBg: "#AAF3E3",
    category: "Technology & Consumer Electronics",
    audienceMetric: "650K+",
    metricLabel: "Tech Community",
    focus: "Hardware reviews, smartphones, productivity setups, AI tools",
    summary:
      "High-fidelity hardware stress tests and real-world tech usability reviews that help discerning buyers make confident purchasing choices.",
    verified: true,
  },
  {
    id: "abhi-and-niyu",
    name: "Abhi and Niyu",
    monogram: "A&N",
    pastelBg: "#FFF2BF",
    pastelHoverBg: "#FFECA6",
    category: "Social Impact & Storytelling",
    audienceMetric: "5M+",
    metricLabel: "Digital Community",
    focus: "National development, environmental innovations, unsung heroes, positive culture",
    summary:
      "Pioneering solution-driven digital journalism in India, crafting viral visual essays on indigenous innovation, sustainability, and civic pride.",
    verified: true,
  },
  {
    id: "ashu-sir",
    name: "Ashu Sir",
    monogram: "AS",
    pastelBg: "#E7E0F8",
    pastelHoverBg: "#DDD2F5",
    category: "Science, Education & EdTech",
    audienceMetric: "7M+",
    metricLabel: "Learners Reached",
    focus: "Practical physics, science experiments, conceptual clarity, exam preparation",
    summary:
      "Transforming complex physics laws into captivating, explosive real-world kitchen experiments loved by millions of school and college students.",
    verified: true,
  },
  {
    id: "gaurav-taneja",
    name: "Gaurav Taneja",
    monogram: "GT",
    pastelBg: "#DDEBFA",
    pastelHoverBg: "#CEE1F8",
    category: "Fitness, Aviation & Lifestyle",
    audienceMetric: "10M+",
    metricLabel: "Cross-Platform Following",
    focus: "Fitness discipline, commercial aviation lore, family lifestyle vlogging",
    summary:
      "One of India's most recognized lifestyle personalities, connecting with household audiences through disciplined fitness ethos and candid vlogging.",
    verified: true,
  },
];
