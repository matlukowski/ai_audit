import { AUDIT_SCORE_WEIGHTS } from "./audit-config";

export type CategoryScores = {
  aiOfferGap: number;
  ctaConversion: number;
  copyClarity: number;
  seo: number;
  performance: number;
};

export function clampScore(score: number, max: number) {
  return Math.max(0, Math.min(max, Math.round(score)));
}

export function calculateTotalScore(scores: CategoryScores) {
  return clampScore(
    scores.aiOfferGap +
      scores.ctaConversion +
      scores.copyClarity +
      scores.seo +
      scores.performance,
    100,
  );
}

export function normalizeScores(scores: CategoryScores): CategoryScores {
  return {
    aiOfferGap: clampScore(scores.aiOfferGap, AUDIT_SCORE_WEIGHTS.aiOfferGap),
    ctaConversion: clampScore(
      scores.ctaConversion,
      AUDIT_SCORE_WEIGHTS.ctaConversion,
    ),
    copyClarity: clampScore(scores.copyClarity, AUDIT_SCORE_WEIGHTS.copyClarity),
    seo: clampScore(scores.seo, AUDIT_SCORE_WEIGHTS.seo),
    performance: clampScore(scores.performance, AUDIT_SCORE_WEIGHTS.performance),
  };
}
