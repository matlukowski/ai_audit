import { SELLsoft } from "@/lib/audit-config";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 text-slate-950">
      <article className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 leading-7 shadow-sm">
        <h1 className="text-3xl font-semibold">Prywatnosc</h1>
        <p className="mt-4 text-slate-700">
          AI Audit przetwarza podany URL, adres email, wynik audytu oraz
          wygenerowany raport PDF w celu przygotowania i wyslania raportu.
          Dane sluza rowniez do kontaktu w sprawie potencjalnego wdrozenia AI
          przez {SELLsoft.name}.
        </p>
        <p className="mt-4 text-slate-700">
          W sprawach dotyczacych danych napisz na{" "}
          <a
            className="font-semibold text-emerald-700"
            href={`mailto:${SELLsoft.contactEmail}`}
          >
            {SELLsoft.contactEmail}
          </a>
          .
        </p>
      </article>
    </main>
  );
}
