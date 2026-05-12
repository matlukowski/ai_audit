import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: {
    publicId: v.string(),
    url: v.string(),
    normalizedUrl: v.string(),
    email: v.string(),
    ipHash: v.optional(v.string()),
    userAgent: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("auditJobs", {
      ...args,
      status: "queued",
      currentStep: "queued",
      progress: 0,
      consentAccepted: true,
      consentTextVersion: "2026-05-12",
      retryCount: 0,
    });
  },
});

export const getPublicStatus = query({
  args: { publicId: v.string() },
  handler: async (ctx, args) => {
    const job = await ctx.db
      .query("auditJobs")
      .withIndex("by_public_id", (q) => q.eq("publicId", args.publicId))
      .unique();

    if (!job) {
      return null;
    }

    const result = await ctx.db
      .query("auditResults")
      .withIndex("by_job", (q) => q.eq("jobId", job._id))
      .unique();

    return {
      publicId: job.publicId,
      status: job.status,
      currentStep: job.currentStep,
      progress: job.progress,
      errorMessage: job.errorMessage,
      result,
    };
  },
});

export const claimNext = mutation({
  args: {},
  handler: async (ctx) => {
    const job = await ctx.db
      .query("auditJobs")
      .withIndex("by_status", (q) => q.eq("status", "queued"))
      .first();

    if (!job) {
      return null;
    }

    await ctx.db.patch(job._id, {
      status: "running",
      currentStep: "validating-url",
      progress: 5,
      startedAt: Date.now(),
    });

    return job;
  },
});

export const updateProgress = mutation({
  args: {
    jobId: v.id("auditJobs"),
    currentStep: v.string(),
    progress: v.number(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.jobId, {
      currentStep: args.currentStep,
      progress: args.progress,
    });
  },
});

export const fail = mutation({
  args: { jobId: v.id("auditJobs"), errorMessage: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.jobId, {
      status: "failed",
      currentStep: "failed",
      errorMessage: args.errorMessage,
      completedAt: Date.now(),
    });
  },
});
