import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const resultId = await ctx.db.insert("auditResults", {
      ...args,
      emailStatus: "pending",
      createdAt: Date.now(),
    });

    await ctx.db.patch(args.jobId, {
      status: "completed",
      currentStep: "completed",
      progress: 100,
      completedAt: Date.now(),
    });

    return resultId;
  },
});

export const updateEmailStatus = mutation({
  args: {
    resultId: v.id("auditResults"),
    emailStatus: v.union(
      v.literal("pending"),
      v.literal("sent"),
      v.literal("failed"),
    ),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.resultId, { emailStatus: args.emailStatus });
  },
});
