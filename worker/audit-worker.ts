import { calculateTotalScore, normalizeScores } from "../src/lib/audit-scoring";
import { SELLsoft } from "../src/lib/audit-config";
import { auditReportSchema } from "../src/lib/report-schema";
import { assertSafePublicUrl } from "../src/lib/url-security";

type AuditJob = {
  _id: string;
  publicId: string;
  normalizedUrl: string;
  email: string;
};

async function claimNextJob(): Promise<AuditJob | null> {
  // Next implementation step: replace this with ConvexHttpClient + api.audits.claimNext
  // after `npx convex dev` generates typed bindings.
  return null;
}

async function processJob(job: AuditJob) {
  await assertSafePublicUrl(job.normalizedUrl);

  const scores = normalizeScores({
    aiOfferGap: 12,
    ctaConversion: 10,
    copyClarity: 8,
    seo: 9,
    performance: 8,
  });

  const report = auditReportSchema.parse({
    executiveSummary:
      "Wstepny szkielet raportu. Pelna analiza zostanie podlaczona do Puppeteer, Lighthouse i OpenAI w kolejnym kroku.",
    totalScore: calculateTotalScore(scores),
    categoryScores: scores,
    topFindings: [
      {
        title: "Brak widocznej oferty AI",
        severity: "high",
        evidence: "Homepage nie komunikuje uslug AI w sposob jednoznaczny.",
        recommendation:
          "Dodaj sekcje pokazujaca, gdzie AI wzmacnia obecna oferte agencji.",
      },
    ],
    aiOpportunities: [
      {
        title: "AI reporting assistant",
        whyItFits:
          "Agencje marketingowe regularnie raportuja wyniki kampanii klientom.",
        missingSignal:
          "Strona nie pokazuje automatyzacji raportowania ani wnioskow z danych.",
        sellsoftAngle: `W sprawie wdrozenia napisz na ${SELLsoft.contactEmail}.`,
      },
    ],
    ctaRecommendation:
      "Dodaj CTA kierujace do rozmowy o automatyzacji marketingu i sprzedazy.",
    emailSummary:
      "Twoj raport AI Audit jest gotowy. W zalaczniku znajdziesz najwazniejsze luki i szanse.",
    pdfSections: [
      {
        title: "Podsumowanie",
        body: "To placeholder dla pelnego raportu PDF.",
      },
    ],
  });

  console.log("Processed audit job", job.publicId, report.totalScore);
}

async function main() {
  console.log("AI Audit worker started");
  const job = await claimNextJob();
  if (!job) {
    console.log("No queued jobs");
    return;
  }

  await processJob(job);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
