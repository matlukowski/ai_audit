import { z } from "zod";

export const auditReportSchema = z.object({
  executiveSummary: z.string(),
  totalScore: z.number().min(0).max(100),
  categoryScores: z.object({
    aiOfferGap: z.number().min(0).max(35),
    ctaConversion: z.number().min(0).max(20),
    seo: z.number().min(0).max(15),
    copyClarity: z.number().min(0).max(15),
    performance: z.number().min(0).max(15),
  }),
  topFindings: z.array(
    z.object({
      title: z.string(),
      severity: z.enum(["high", "medium", "low"]),
      evidence: z.string(),
      recommendation: z.string(),
    }),
  ),
  aiOpportunities: z.array(
    z.object({
      title: z.string(),
      whyItFits: z.string(),
      missingSignal: z.string(),
      sellsoftAngle: z.string(),
    }),
  ),
  ctaRecommendation: z.string(),
  emailSummary: z.string(),
  pdfSections: z.array(
    z.object({
      title: z.string(),
      body: z.string(),
    }),
  ),
});

export type AuditReport = z.infer<typeof auditReportSchema>;
