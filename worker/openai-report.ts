import OpenAI from "openai";
import { SELLsoft } from "../src/lib/audit-config";
import { AuditReport, auditReportSchema } from "../src/lib/report-schema";
import { PageSignals } from "./signals";
import { CategoryScores, calculateTotalScore } from "../src/lib/audit-scoring";
import { LighthouseMetrics } from "./lighthouse-audit";

type GenerateAuditReportInput = {
  url: string;
  signals: PageSignals;
  scores: CategoryScores;
  lighthouseMetrics: LighthouseMetrics;
};

export async function generateAuditReport({
  url,
  signals,
  scores,
  lighthouseMetrics,
}: GenerateAuditReportInput): Promise<AuditReport> {
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const model = process.env.OPENAI_MODEL ?? "gpt-5.2";

  const response = await client.responses.create({
    model,
    input: [
      {
        role: "system",
        content:
          "Jestes ekspertem od audytu stron agencji marketingowych. Pisz po polsku, konkretnie i bez wdrozeniowych instrukcji technicznych.",
      },
      {
        role: "user",
        content: JSON.stringify({
          task: "Wygeneruj executive AI Audit dla homepage agencji marketingowej.",
          url,
          sellsoftContact: SELLsoft.contactEmail,
          sellsoftWebsite: SELLsoft.websiteUrl,
          signals,
          scores,
          totalScore: calculateTotalScore(scores),
          lighthouseMetrics,
        }),
      },
    ],
    text: {
      format: {
        type: "json_schema",
        name: "audit_report",
        strict: true,
        schema: {
          type: "object",
          additionalProperties: false,
          required: [
            "executiveSummary",
            "totalScore",
            "categoryScores",
            "topFindings",
            "aiOpportunities",
            "ctaRecommendation",
            "emailSummary",
            "pdfSections",
          ],
          properties: {
            executiveSummary: { type: "string" },
            totalScore: { type: "number" },
            categoryScores: {
              type: "object",
              additionalProperties: false,
              required: [
                "aiOfferGap",
                "ctaConversion",
                "seo",
                "copyClarity",
                "performance",
              ],
              properties: {
                aiOfferGap: { type: "number" },
                ctaConversion: { type: "number" },
                seo: { type: "number" },
                copyClarity: { type: "number" },
                performance: { type: "number" },
              },
            },
            topFindings: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                required: ["title", "severity", "evidence", "recommendation"],
                properties: {
                  title: { type: "string" },
                  severity: { type: "string", enum: ["high", "medium", "low"] },
                  evidence: { type: "string" },
                  recommendation: { type: "string" },
                },
              },
            },
            aiOpportunities: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                required: ["title", "whyItFits", "missingSignal", "sellsoftAngle"],
                properties: {
                  title: { type: "string" },
                  whyItFits: { type: "string" },
                  missingSignal: { type: "string" },
                  sellsoftAngle: { type: "string" },
                },
              },
            },
            ctaRecommendation: { type: "string" },
            emailSummary: { type: "string" },
            pdfSections: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                required: ["title", "body"],
                properties: {
                  title: { type: "string" },
                  body: { type: "string" },
                },
              },
            },
          },
        },
      },
    },
  });

  return auditReportSchema.parse(JSON.parse(response.output_text));
}
