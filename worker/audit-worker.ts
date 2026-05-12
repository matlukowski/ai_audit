import { calculateTotalScore, normalizeScores } from "../src/lib/audit-scoring";
import { SELLsoft } from "../src/lib/audit-config";
import { assertSafePublicUrl } from "../src/lib/url-security";
import { getDomain } from "../src/lib/validation";
import { fetchHomepage } from "./page-fetch";
import { runLighthouseAudit } from "./lighthouse-audit";
import { extractPageSignals, scoreSignals } from "./signals";
import { generateAuditReport } from "./openai-report";
import { generatePdfBuffer } from "./pdf-report";
import { sendReportEmail } from "./email";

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

  const homepage = await fetchHomepage(job.normalizedUrl);
  const [lighthouseMetrics] = await Promise.all([
    runLighthouseAudit(homepage.finalUrl),
  ]);
  const signals = extractPageSignals(homepage.html);
  const scores = normalizeScores(
    scoreSignals(signals, lighthouseMetrics.performanceScore),
  );

  const report = await generateAuditReport({
    url: homepage.finalUrl,
    signals,
    scores,
    lighthouseMetrics,
  });
  const pdf = await generatePdfBuffer(getDomain(homepage.finalUrl), report);

  console.log(
    "Processed audit job",
    job.publicId,
    calculateTotalScore(scores),
    `${pdf.length} bytes`,
  );

  if (process.env.RESEND_API_KEY && process.env.REPORT_FROM_EMAIL) {
    await sendReportEmail({
      to: job.email,
      domain: getDomain(homepage.finalUrl),
      report,
    });
  } else {
    console.log(
      `Email skipped. Configure provider to send reports from ${SELLsoft.contactEmail}.`,
    );
  }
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
