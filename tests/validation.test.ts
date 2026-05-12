import assert from "node:assert/strict";
import test from "node:test";
import { getDomain, normalizeHomepageUrl } from "../src/lib/validation";

test("normalizeHomepageUrl adds https by default", () => {
  assert.equal(normalizeHomepageUrl("example.com"), "https://example.com/");
});

test("normalizeHomepageUrl strips credentials and hash", () => {
  assert.equal(
    normalizeHomepageUrl("https://user:pass@example.com/#kontakt"),
    "https://example.com/",
  );
});

test("getDomain removes www prefix", () => {
  assert.equal(getDomain("https://www.example.com/oferta"), "example.com");
});
