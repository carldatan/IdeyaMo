"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Button,
  ContourField,
  RoutePlate,
  SelectField,
} from "@/components/ui";
import type { GenerationResult, HistoryRow } from "@/lib/types";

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
const FIELD_NOTES_KEY = "ideyamo:field-notes";
const MAX_FIELD_NOTES = 20;

function routeCode(title: string) {
  let hash = 0;
  for (const char of title) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return `FG-${hash.toString(16).slice(-3).toUpperCase()}`;
}

function isGenerationResult(value: unknown): value is GenerationResult {
  const ideas = (value as GenerationResult)?.ideas;
  return (
    Array.isArray(ideas) &&
    ideas.length > 0 &&
    ideas.every(
      (idea) =>
        typeof idea?.title === "string" &&
        typeof idea?.summary === "string" &&
        Array.isArray(idea?.objectives) &&
        Array.isArray(idea?.features) &&
        Array.isArray(idea?.techStack) &&
        Array.isArray(idea?.plan),
    )
  );
}

function isHistoryRow(value: unknown): value is HistoryRow {
  const row = value as HistoryRow;
  return (
    typeof row?.id === "string" &&
    typeof row?.created_at === "string" &&
    typeof row?.field === "string" &&
    typeof row?.difficulty === "string" &&
    typeof row?.technology === "string" &&
    isGenerationResult(row?.result)
  );
}

function readFieldNotes(): HistoryRow[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(FIELD_NOTES_KEY) ?? "[]");
    return Array.isArray(parsed)
      ? parsed.filter(isHistoryRow).slice(0, MAX_FIELD_NOTES)
      : [];
  } catch {
    return [];
  }
}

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

function RouteGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="h-8 w-8 shrink-0 stroke-route-deep"
      fill="none"
      strokeWidth="1.5"
    >
      <path d="M3 26C10 22 8 14 16 12S23 18 29 6" />
      <circle cx="16" cy="12" r="2.5" fill="var(--paper)" />
      <circle cx="29" cy="6" r="2.5" fill="var(--paper)" />
    </svg>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`h-4 w-4 stroke-current ${className}`}
      fill="none"
      strokeWidth="1.5"
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

export default function Home() {
  const [field, setField] = useState(FIELDS[0]);
  const [difficulty, setDifficulty] = useState(DIFFICULTIES[1]);
  const [technology, setTechnology] = useState(TECHNOLOGIES[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorHint, setErrorHint] = useState("Try again shortly.");
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [active, setActive] = useState(0);
  const [runKey, setRunKey] = useState("initial");
  const [restored, setRestored] = useState(false);
  const [saved, setSaved] = useState(false);
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const offline = useOffline();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LAST_RESULT_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (isGenerationResult(parsed)) {
        // hydration-safe: localStorage differs from SSR HTML, so restore after mount
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setResult(parsed);
        setRestored(true);
      } else if (raw) {
        localStorage.removeItem(LAST_RESULT_KEY);
      }
    } catch {
      localStorage.removeItem(LAST_RESULT_KEY);
    }

    setHistory(readFieldNotes());
  }, []);

  async function generate(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setSaved(false);
    setRestored(false);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field, difficulty, technology }),
      });
      const data = await response.json();
      if (!response.ok) {
        const failure = new Error(data.error ?? "Generation failed.") as Error & {
          hint?: string;
        };
        failure.hint =
          response.status === 400
            ? "Check the trailhead settings and try again."
            : "Try again shortly.";
        throw failure;
      }
      setResult(data);
      setActive(0);
      setRunKey(String(Date.now()));
      localStorage.setItem(LAST_RESULT_KEY, JSON.stringify(data));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed.");
      setErrorHint(
        (err as Error & { hint?: string }).hint ?? "Try again shortly.",
      );
    } finally {
      setLoading(false);
    }
  }

  function saveToHistory() {
    if (!result) return;
    setSaved(false);
    setError(null);
    const row: HistoryRow = {
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      field,
      difficulty,
      technology,
      result,
    };
    const next = [row, ...history].slice(0, MAX_FIELD_NOTES);
    try {
      localStorage.setItem(FIELD_NOTES_KEY, JSON.stringify(next));
      setHistory(next);
      setSaved(true);
    } catch {
      setError("Could not save to field notes.");
      setErrorHint("Browser storage is unavailable or full.");
    }
  }

  function loadHistoryRow(row: HistoryRow) {
    setResult(row.result);
    setField(row.field);
    setDifficulty(row.difficulty);
    setTechnology(row.technology);
    setActive(0);
    setRunKey(row.id);
    setSaved(false);
    setRestored(false);
  }

  const current = result?.ideas[active] ?? result?.ideas[0];
  const currentCode = current ? routeCode(current.title) : "";

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-3 pb-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <RouteGlyph />
            <h1 className="font-display text-4xl font-semibold uppercase tracking-[-0.02em] text-ink-deep">
              Ideyamo
            </h1>
          </div>
          <div className="text-right">
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-ink-soft">
              Field guide
            </p>
            <p className="tabular text-xs uppercase tracking-wide text-route-deep">
              {currentCode || "FG—"}
            </p>
          </div>
        </div>
        <ContourField difficulty={difficulty} className="h-20 w-full" />
      </header>

      {offline && (
        <p
          role="status"
          className="notice-in mb-5 bg-ink px-4 py-3 text-sm font-medium text-paper"
        >
          <span className="font-display uppercase tracking-widest">
            Off trail
          </span>{" "}
          — generation is unavailable. Your cached route is still here.
        </p>
      )}

      <section aria-labelledby="trailhead-heading">
        <h2
          id="trailhead-heading"
          className="font-display text-xl font-semibold uppercase tracking-wide text-ink-deep"
        >
          Trailhead
        </h2>
        <p className="summary-measure mt-1 text-sm text-ink-soft">
          Set three bearings. Each request plots three project routes.
        </p>
        <form
          onSubmit={generate}
          className="mt-5 grid gap-4 sm:grid-cols-3 lg:items-end"
        >
          <SelectField
            id="field"
            label="Field"
            value={field}
            options={FIELDS}
            onChange={setField}
          />
          <SelectField
            id="difficulty"
            label="Grade"
            value={difficulty}
            options={DIFFICULTIES}
            onChange={setDifficulty}
          />
          <SelectField
            id="technology"
            label="Preferred kit"
            value={technology}
            options={TECHNOLOGIES}
            onChange={setTechnology}
          />
          <div className="sm:col-span-3 lg:col-start-3">
            <Button
              type="submit"
              disabled={loading || offline}
              className="w-full lg:w-auto"
            >
              {loading ? "Plotting…" : "Plot routes"}
              <ArrowIcon className={loading ? "route-arrow" : undefined} />
            </Button>
          </div>
        </form>
      </section>

      {error && (
        <p
          role="alert"
          className="notice-in mt-6 bg-route-deep px-4 py-3 text-sm font-medium text-paper"
        >
          {error} {errorHint}
        </p>
      )}

      {loading && !result && (
        <div
          role="status"
          className="mt-10 border border-dashed border-rule px-5 py-8 text-ink-soft"
        >
          <ContourField
            difficulty={difficulty}
            animated
            className="h-16 w-full"
          />
          <p className="mt-3 font-display text-lg uppercase tracking-wide text-ink">
            Plotting routes…
          </p>
        </div>
      )}

      {restored && current && (
        <p className="mt-6 text-xs uppercase tracking-wide text-ink-soft">
          Showing the last route cached on this device.
        </p>
      )}

      {result && current && (
        <section className="mt-10" aria-label="Generated project routes">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-ink-deep">
              Route index
            </h2>
            <Button
              onClick={saveToHistory}
              disabled={saved || offline}
              variant="secondary"
            >
              {saved ? "Saved to field notes" : "Save to field notes"}
            </Button>
          </div>
          <div className="grid gap-6 lg:grid-cols-[15rem_1fr]">
            <nav aria-label="Routes">
              <ol className="rule-top">
                {result.ideas.map((idea, index) => (
                  <li key={idea.title} className="rule-bottom">
                    <button
                      type="button"
                      onClick={() => {
                        setActive(index);
                        setRunKey(`${runKey}-${index}`);
                      }}
                      aria-current={active === index ? "true" : undefined}
                      className={`flex w-full gap-3 px-2 py-3 text-left transition-colors ${
                        active === index
                          ? "bg-paper-raised text-ink-deep"
                          : "text-ink-soft hover:bg-paper-raised hover:text-ink"
                      }`}
                    >
                      <span className="tabular font-display text-sm font-bold text-route-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-sm font-semibold uppercase leading-tight tracking-wide">
                        {idea.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-xs uppercase tracking-wide text-ink-soft">
                {field} · {difficulty} · {technology}
              </p>
            </nav>
            <RoutePlate
              key={runKey}
              idea={current}
              number={active + 1}
              code={currentCode}
              difficulty={difficulty}
              runKey={runKey}
            />
          </div>
        </section>
      )}

      <section className="mt-12" aria-labelledby="history-heading">
        <h2
          id="history-heading"
          className="font-display text-xl font-semibold uppercase tracking-wide text-ink-deep"
        >
          Field notes
        </h2>
        {history.length > 0 ? (
          <ol className="rule-top mt-4">
            {history.map((row, index) => (
              <li key={row.id} className="rule-bottom">
                <button
                  type="button"
                  onClick={() => loadHistoryRow(row)}
                  className="flex w-full items-center gap-3 px-2 py-3 text-left transition-colors hover:bg-paper-raised"
                >
                  <span className="tabular font-display text-sm font-bold text-route-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-sm font-semibold uppercase tracking-wide text-ink">
                      {row.result?.ideas?.[0]?.title ?? "Saved routes"}
                    </span>
                    <span className="block truncate text-xs text-ink-soft">
                      {row.field} · {row.difficulty} · {row.technology} ·{" "}
                      {new Date(row.created_at).toLocaleDateString()}
                    </span>
                  </span>
                  <ArrowIcon />
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 border border-dashed border-rule px-4 py-6 text-sm text-ink-soft">
            No saved routes yet. Plot a route above, then choose “Save to field
            notes”.
          </p>
        )}
      </section>
    </main>
  );
}
