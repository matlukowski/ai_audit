import { AuditForm } from "@/components/audit-form";
import { SELLsoft } from "@/lib/audit-config";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-10 px-5 py-10 md:grid-cols-[1fr_420px] md:px-8">
        <div className="max-w-2xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
            {SELLsoft.name} / AI Audit
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
            AI Audit dla agencji marketingowych
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-650">
            Sprawdz, czy Twoja strona pokazuje potencjal uslug AI i gdzie
            tracisz zapytania od klientow, ktorzy szukaja automatyzacji,
            content ops, lepszych kampanii i wsparcia sprzedazy.
          </p>

          <div className="mt-8 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
            {["AI offer gap", "CTA i copy", "SEO + performance"].map((item) => (
              <div
                key={item}
                className="rounded-md border border-slate-200 bg-white px-4 py-3"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-slate-950">
              Wygeneruj raport
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Po podaniu emaila uruchomimy pelny audyt homepage i wyslemy PDF
              z podsumowaniem.
            </p>
          </div>
          <AuditForm />
        </div>
      </section>
    </main>
  );
}
