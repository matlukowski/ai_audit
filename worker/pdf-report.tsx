import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import { SELLsoft } from "../src/lib/audit-config";
import { AuditReport } from "../src/lib/report-schema";

const styles = StyleSheet.create({
  page: { padding: 42, fontSize: 11, color: "#0f172a" },
  eyebrow: { color: "#047857", fontSize: 9, marginBottom: 16 },
  title: { fontSize: 28, marginBottom: 12 },
  subtitle: { fontSize: 13, color: "#475569", marginBottom: 24 },
  score: { fontSize: 44, color: "#047857", marginBottom: 8 },
  section: { marginTop: 18 },
  sectionTitle: { fontSize: 16, marginBottom: 8 },
  body: { lineHeight: 1.5, color: "#334155" },
  item: { marginBottom: 8, lineHeight: 1.45 },
});

function AuditDocument({
  domain,
  report,
}: {
  domain: string;
  report: AuditReport;
}) {
  return (
    <Document title={`AI Audit - ${domain}`}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.eyebrow}>{SELLsoft.name} / AI Audit</Text>
        <Text style={styles.title}>AI Audit dla {domain}</Text>
        <Text style={styles.subtitle}>{report.executiveSummary}</Text>
        <Text style={styles.score}>{report.totalScore}/100</Text>
        <Text style={styles.body}>
          Kontakt wdrozeniowy: {SELLsoft.contactEmail} / {SELLsoft.websiteUrl}
        </Text>
      </Page>

      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Najwazniejsze braki</Text>
        {report.topFindings.map((finding) => (
          <View key={finding.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{finding.title}</Text>
            <Text style={styles.body}>{finding.evidence}</Text>
            <Text style={styles.body}>{finding.recommendation}</Text>
          </View>
        ))}
      </Page>

      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Szanse AI</Text>
        {report.aiOpportunities.map((opportunity) => (
          <View key={opportunity.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{opportunity.title}</Text>
            <Text style={styles.item}>{opportunity.whyItFits}</Text>
            <Text style={styles.item}>{opportunity.missingSignal}</Text>
            <Text style={styles.body}>{opportunity.sellsoftAngle}</Text>
          </View>
        ))}
      </Page>
    </Document>
  );
}

export function generatePdfBuffer(domain: string, report: AuditReport) {
  return renderToBuffer(<AuditDocument domain={domain} report={report} />);
}
