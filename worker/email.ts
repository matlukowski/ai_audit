import { Resend } from "resend";
import { SELLsoft } from "../src/lib/audit-config";
import { AuditReport } from "../src/lib/report-schema";

export async function sendReportEmail({
  to,
  domain,
  report,
  pdfUrl,
}: {
  to: string;
  domain: string;
  report: AuditReport;
  pdfUrl?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.REPORT_FROM_EMAIL;

  if (!apiKey || !from) {
    throw new Error("Email provider is not configured.");
  }

  const resend = new Resend(apiKey);

  await resend.emails.send({
    from,
    to,
    replyTo: SELLsoft.contactEmail,
    subject: `Twoj AI Audit dla ${domain} jest gotowy`,
    text: [
      report.emailSummary,
      "",
      `Wynik: ${report.totalScore}/100`,
      pdfUrl ? `Raport PDF: ${pdfUrl}` : "",
      "",
      `Jesli chcesz porozmawiac o wdrozeniu AI, odpisz na ${SELLsoft.contactEmail} lub wejdz na ${SELLsoft.websiteUrl}.`,
    ].join("\n"),
  });
}
