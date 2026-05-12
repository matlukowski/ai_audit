export const SELLsoft = {
  name: "Sellsoft",
  contactEmail: "mateusz@trysellsoft.com",
  websiteUrl: "https://www.sellsofthq.com/",
};

export const AUDIT_SCORE_WEIGHTS = {
  aiOfferGap: 35,
  ctaConversion: 20,
  copyClarity: 15,
  seo: 15,
  performance: 15,
} as const;

export const AUDIT_STEPS = [
  "queued",
  "validating-url",
  "rendering-homepage",
  "running-lighthouse",
  "extracting-signals",
  "generating-report",
  "building-pdf",
  "sending-email",
  "completed",
] as const;
