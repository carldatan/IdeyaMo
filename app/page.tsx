"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { GenerationResult, HistoryRow, ProjectIdea } from "@/lib/types";

const FIELDS = [
  "Web Development",
  "Mobile Apps",
  "AI / Machine Learning",
  "Data Science",
  "IoT / Embedded",
  "Game Development",
  "Cybersecurity",
  "Other",
];
const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];
const TECHNOLOGIES = [
  "No preference",
  "Next.js / React",
  "Node.js",
  "Python",
  "Java",
  "Flutter",
  "React Native",
];

const LAST_RESULT_KEY = "ideyamo:last-result";

function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function useOffline() {
  return useSyncExternalStore(
    subscribeOnline,
    () => !navigator.onLine,
    () => false,
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-sky-800/60 bg-sky-950/50 px-2.5 py-0.5 text-xs text-sky-300">
      {children}
    </span>
  );
}

function IdeaCard({ idea }: { idea: ProjectIdea }) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <div>
        <h3 className="text-lg font-semibold text-sky-300">{idea.title}</h3>
        <p className="mt-1 text-sm text-slate-400">{idea.summary}</p>
      </div>

      <section>
        <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Objectives
        </h4>
        <ul className="list-inside list-disc space-y-0.5 text-sm text-slate-300">
          {idea.objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </section>

      <section>
        <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Features
        </h4>
        <ul className="list-inside list-disc space-y-0.5 text-sm text-slate-300">
          {idea.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      <section>
        <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Tech stack
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {idea.techStack.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      </section>

      <section>
        <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Project plan
        </h4>
        <ol className="space-y-2">
          {idea.plan.map((p) => (
            <li key={p.phase} className="rounded-lg bg-slate-950/60 p-3">
              <p className="text-sm font-medium text-amber-300/90">{p.phase}</p>
              <ul className="mt-1 list-inside list-disc space-y-0.5 text-sm text-slate-400">
                {p.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}

function selectClass(extra = "") {
  return `w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-sky-500 ${extra}`;
}

export default function Home() {
  const [field, setField] = useState(FIELDS[0]);
  const [difficulty, setDifficulty] = useState(DIFFICULTIES[1]);
  const [technology, setTechnology] = useState(TECHNOLOGIES[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [restored, setRestored] = useState(false);
  const [saved, setSaved] = useState(false);
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const offline = useOffline();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LAST_RESULT_KEY);
      if (raw) {
        // hydration-safe: localStorage differs from SSR HTML, so restore after mount
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setResult(JSON.parse(raw));
        setRestored(true);
      }
    } catch {}

    fetch("/api/history")
      .then((r) => r.json())
      .then((d) => setHistory(d.ideas ?? []))
      .catch(() => {});
  }, []);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSaved(false);
    setRestored(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field, difficulty, technology }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Generation failed.");
      setResult(data);
      localStorage.setItem(LAST_RESULT_KEY, JSON.stringify(data));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed.");
    } finally {
      setLoading(false);
    }
  }

  async function saveToHistory() {
    if (!result) return;
    setSaved(false);
    const res = await fetch("/api/history", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ field, difficulty, technology, result }),
    }).catch(() => null);
    if (res?.ok) {
      setSaved(true);
      fetch("/api/history")
        .then((r) => r.json())
        .then((d) => setHistory(d.ideas ?? []))
        .catch(() => {});
    }
  }

  function loadHistoryRow(row: HistoryRow) {
    setResult(row.result);
    setField(row.field);
    setDifficulty(row.difficulty);
    setTechnology(row.technology);
    setSaved(false);
    setRestored(false);
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          IdeyaMo
        </h1>
        <p className="text-slate-400">
          Pick a field, difficulty and tech — get project titles, objectives,
          features, stacks and a phased plan.
        </p>
      </header>

      {offline && (
        <div className="rounded-lg border border-amber-700/50 bg-amber-950/40 px-4 py-3 text-sm text-amber-300">
          You&apos;re offline. Generating is unavailable — your last result is
          shown below.
        </div>
      )}

      <form
        onSubmit={generate}
        className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end"
      >
        <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-300">
          Field
          <select
            value={field}
            onChange={(e) => setField(e.target.value)}
            className={selectClass()}
          >
            {FIELDS.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-300">
          Difficulty
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className={selectClass()}
          >
            {DIFFICULTIES.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-300">
          Preferred tech
          <select
            value={technology}
            onChange={(e) => setTechnology(e.target.value)}
            className={selectClass()}
          >
            {TECHNOLOGIES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          disabled={loading || offline}
          className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Generating…" : "Generate ideas"}
        </button>
      </form>

      {error && (
        <div className="rounded-lg border border-red-800/50 bg-red-950/40 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {restored && result && (
        <p className="text-xs text-slate-500">
          Showing your last generated result (cached on this device).
        </p>
      )}

      {result && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={saveToHistory}
              disabled={saved || offline}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-600 hover:text-sky-300 disabled:opacity-50"
            >
              {saved ? "Saved ✓" : "Save to history"}
            </button>
            <span className="text-xs text-slate-500">
              {field} · {difficulty} · {technology}
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {result.ideas.map((idea) => (
              <IdeaCard key={idea.title} idea={idea} />
            ))}
          </div>
        </div>
      )}

      {history.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-slate-200">
            Saved history
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {history.map((row) => (
              <li key={row.id}>
                <button
                  onClick={() => loadHistoryRow(row)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-3 text-left transition hover:border-sky-700"
                >
                  <p className="text-sm font-medium text-slate-200">
                    {row.result?.ideas?.[0]?.title ?? "Saved ideas"}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {row.field} · {row.difficulty} · {row.technology} ·{" "}
                    {new Date(row.created_at).toLocaleDateString()}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="mt-auto pt-8 text-center text-xs text-slate-600">
        IdeyaMo · Next.js + Supabase + Gemini · installable PWA
      </footer>
    </main>
  );
}
