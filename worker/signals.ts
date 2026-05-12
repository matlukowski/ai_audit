export type PageSignals = {
  title: string;
  description: string;
  h1: string;
  textSample: string;
  ctaTexts: string[];
  aiMentions: string[];
};

const AI_TERMS = [
  "ai",
  "sztuczna inteligencja",
  "automatyzacja",
  "chatbot",
  "agent",
  "machine learning",
  "personalizacja",
  "predykcja",
];

const CTA_TERMS = [
  "kontakt",
  "umow",
  "wycena",
  "konsultacja",
  "demo",
  "porozmawiaj",
  "napisz",
];

function stripTags(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function firstMatch(html: string, pattern: RegExp) {
  return html.match(pattern)?.[1]?.replace(/\s+/g, " ").trim() ?? "";
}

export function extractPageSignals(html: string): PageSignals {
  const text = stripTags(html);
  const lowerText = text.toLowerCase();
  const aiMentions = AI_TERMS.filter((term) => lowerText.includes(term));
  const ctaTexts = CTA_TERMS.filter((term) => lowerText.includes(term));

  return {
    title: firstMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i),
    description:
      firstMatch(
        html,
        /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["'][^>]*>/i,
      ) ||
      firstMatch(
        html,
        /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["'][^>]*>/i,
      ),
    h1: firstMatch(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i),
    textSample: text.slice(0, 8_000),
    ctaTexts,
    aiMentions,
  };
}

export function scoreSignals(signals: PageSignals, performanceScore: number) {
  return {
    aiOfferGap: signals.aiMentions.length > 0 ? 18 : 5,
    ctaConversion: signals.ctaTexts.length > 0 ? 14 : 5,
    copyClarity: signals.h1 && signals.description ? 12 : 7,
    seo: signals.title && signals.description && signals.h1 ? 12 : 6,
    performance: Math.round((performanceScore / 100) * 15),
  };
}
