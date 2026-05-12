import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateTotalScore,
  clampScore,
  normalizeScores,
} from "../src/lib/audit-scoring";

test("clampScore keeps scores inside category bounds", () => {
  assert.equal(clampScore(-10, 15), 0);
  assert.equal(clampScore(8.6, 15), 9);
  assert.equal(clampScore(25, 15), 15);
});

test("normalizeScores applies configured category maxima", () => {
  assert.deepEqual(
    normalizeScores({
      aiOfferGap: 99,
      ctaConversion: 99,
      copyClarity: 99,
      seo: 99,
      performance: 99,
    }),
    {
      aiOfferGap: 35,
      ctaConversion: 20,
      copyClarity: 15,
      seo: 15,
      performance: 15,
    },
  );
});

test("calculateTotalScore sums category scores up to 100", () => {
  assert.equal(
    calculateTotalScore({
      aiOfferGap: 35,
      ctaConversion: 20,
      copyClarity: 15,
      seo: 15,
      performance: 15,
    }),
    100,
  );
});
