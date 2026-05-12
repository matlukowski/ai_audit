export type LighthouseMetrics = {
  performanceScore: number;
  largestContentfulPaint?: number;
  cumulativeLayoutShift?: number;
  totalBlockingTime?: number;
};

export async function runLighthouseAudit(url: string): Promise<LighthouseMetrics> {
  const lighthouse = (await import("lighthouse")).default;
  const puppeteer = await import("puppeteer");
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const endpoint = new URL(browser.wsEndpoint());
    const result = await lighthouse(url, {
      port: Number(endpoint.port),
      output: "json",
      onlyCategories: ["performance"],
      logLevel: "error",
    });

    const lhr = result?.lhr;
    return {
      performanceScore: Math.round((lhr?.categories.performance?.score ?? 0) * 100),
      largestContentfulPaint:
        lhr?.audits["largest-contentful-paint"]?.numericValue,
      cumulativeLayoutShift:
        lhr?.audits["cumulative-layout-shift"]?.numericValue,
      totalBlockingTime: lhr?.audits["total-blocking-time"]?.numericValue,
    };
  } finally {
    await browser.close();
  }
}
