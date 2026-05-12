import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  auditJobs: defineTable({
    publicId: v.string(),
    url: v.string(),
    normalizedUrl: v.string(),
    email: v.string(),
    status: v.union(
      v.literal("queued"),
      v.literal("running"),
      v.literal("completed"),
      v.literal("failed"),
    ),
    currentStep: v.string(),
    progress: v.number(),
    errorMessage: v.optional(v.string()),
    ipHash: v.optional(v.string()),
    userAgent: v.optional(v.string()),
    consentAccepted: v.boolean(),
    consentTextVersion: v.string(),
    retryCount: v.number(),
    startedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
  })
    .index("by_public_id", ["publicId"])
    .index("by_status", ["status"])
    .index("by_email_status", ["email", "status"]),

  auditResults: defineTable({
    jobId: v.id("auditJobs"),
    totalScore: v.number(),
    scores: v.object({
      aiOfferGap: v.number(),
      ctaConversion: v.number(),
      seo: v.number(),
      copyClarity: v.number(),
      performance: v.number(),
    }),
    summary: v.string(),
    topFindings: v.array(v.string()),
    aiOpportunities: v.array(v.string()),
    seoFindings: v.array(v.string()),
    copyFindings: v.array(v.string()),
    ctaFindings: v.array(v.string()),
    performanceFindings: v.array(v.string()),
    lighthouseMetrics: v.any(),
    pdfStorageId: v.optional(v.id("_storage")),
    screenshotStorageId: v.optional(v.id("_storage")),
    emailStatus: v.union(
      v.literal("pending"),
      v.literal("sent"),
      v.literal("failed"),
    ),
    createdAt: v.number(),
  }).index("by_job", ["jobId"]),

  rateLimits: defineTable({
    key: v.string(),
    type: v.union(v.literal("ip"), v.literal("email"), v.literal("domain")),
    count: v.number(),
    windowStart: v.number(),
    lastSeenAt: v.number(),
  }).index("by_key_type", ["key", "type"]),
});
