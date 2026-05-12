"use client";

import { FormEvent, useState } from "react";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "error"; message: string };

export function AuditForm() {
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: "submitting" });

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/audits", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        url: form.get("url"),
        email: form.get("email"),
        consentAccepted: form.get("consent") === "on",
      }),
    });

    const payload = (await response.json()) as {
      publicId?: string;
      error?: string;
    };

    if (!response.ok || !payload.publicId) {
      setState({
        status: "error",
        message:
          payload.error ??
          "Nie udalo sie utworzyc audytu. Sprobuj ponownie za chwile.",
      });
      return;
    }

    window.location.href = `/audit/${payload.publicId}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <label className="grid gap-2 text-sm font-medium text-slate-900">
        Strona agencji
        <input
          required
          name="url"
          type="text"
          inputMode="url"
          placeholder="np. twojaagencja.pl"
          className="h-12 rounded-md border border-slate-300 bg-white px-3 text-base outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-slate-900">
        Email do wysylki raportu
        <input
          required
          name="email"
          type="email"
          placeholder="kontakt@twojaagencja.pl"
          className="h-12 rounded-md border border-slate-300 bg-white px-3 text-base outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
        />
      </label>

      <label className="flex gap-3 text-sm leading-6 text-slate-700">
        <input
          required
          name="consent"
          type="checkbox"
          className="mt-1 size-4 rounded border-slate-300 accent-emerald-600"
        />
        <span>
          Wyrazam zgode na przetworzenie URL i adresu email w celu
          wygenerowania oraz wyslania raportu AI Audit.
        </span>
      </label>

      {state.status === "error" ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={state.status === "submitting"}
        className="h-12 rounded-md bg-emerald-600 px-5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {state.status === "submitting"
          ? "Tworze audyt..."
          : "Wygeneruj audyt"}
      </button>
    </form>
  );
}
