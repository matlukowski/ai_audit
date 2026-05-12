import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createAuditSchema, getDomain, normalizeHomepageUrl } from "@/lib/validation";
import { assertSafePublicUrl } from "@/lib/url-security";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const input = createAuditSchema.parse(json);
    const normalizedUrl = normalizeHomepageUrl(input.url);

    await assertSafePublicUrl(normalizedUrl);

    const publicId = crypto.randomBytes(8).toString("hex");

    // Next implementation step: call Convex `jobs.create` here once the Convex
    // deployment is initialized and generated API bindings exist locally.
    return NextResponse.json({
      publicId,
      domain: getDomain(normalizedUrl),
      status: "queued",
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Nie udalo sie utworzyc audytu.";

    return NextResponse.json({ error: message }, { status: 400 });
  }
}
