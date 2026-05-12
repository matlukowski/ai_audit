import { assertSafePublicUrl } from "../src/lib/url-security";

export type HomepageFetchResult = {
  finalUrl: string;
  html: string;
};

export async function fetchHomepage(url: string): Promise<HomepageFetchResult> {
  await assertSafePublicUrl(url);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);

  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "user-agent":
          "Sellsoft AI Audit Bot/0.1 (+https://www.sellsofthq.com/)",
        accept: "text/html,application/xhtml+xml",
      },
    });

    await assertSafePublicUrl(response.url);

    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.includes("text/html")) {
      throw new Error("Target did not return HTML.");
    }

    const html = await response.text();
    if (html.length > 2_000_000) {
      throw new Error("Homepage HTML is too large.");
    }

    return { finalUrl: response.url, html };
  } finally {
    clearTimeout(timeout);
  }
}
