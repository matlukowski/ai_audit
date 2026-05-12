import Link from "next/link";
import { SELLsoft } from "@/lib/audit-config";

type PageProps = {
  params: Promise<{ publicId: string }>;
};

export default async function AuditStatusPage({ params }: PageProps) {
  const { publicId } = await params;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 text-slate-950">
      <section className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
          {SELLsoft.name} / AI Audit
        </p>
        <h1 className="mt-4 text-3xl font-semibold">Audyt jest w kolejce</h1>
        <p className="mt-3 text-slate-600">
          ID raportu: <span className="font-mono text-slate-900">{publicId}</span>
        </p>
        <div className="mt-6 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">
          Szkielet statusu jest gotowy. Po podpieciu Convex realtime ta strona
          bedzie pokazywac aktualny krok audytu, wynik 0-100 i link do PDF.
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            Nowy audyt
          </Link>
          <a
            href={`mailto:${SELLsoft.contactEmail}`}
            className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Napisz do Mateusza
          </a>
        </div>
      </section>
    </main>
  );
}
