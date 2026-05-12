import { z } from "zod";

export const createAuditSchema = z.object({
  url: z
    .string()
    .trim()
    .min(4, "Podaj adres strony.")
    .max(2048, "Adres URL jest zbyt dlugi."),
  email: z.string().trim().email("Podaj poprawny adres email.").max(320),
  consentAccepted: z.literal(true, {
    error: "Zgoda jest wymagana do wygenerowania raportu.",
  }),
});

export type CreateAuditInput = z.infer<typeof createAuditSchema>;

export function normalizeHomepageUrl(rawUrl: string) {
  const withProtocol = /^https?:\/\//i.test(rawUrl)
    ? rawUrl
    : `https://${rawUrl}`;
  const parsed = new URL(withProtocol);

  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Dozwolone sa tylko adresy http i https.");
  }

  parsed.hash = "";
  parsed.username = "";
  parsed.password = "";

  if (parsed.pathname === "/") {
    parsed.search = "";
  }

  return parsed.toString();
}

export function getDomain(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}
