import Link from "next/link";
import { ContourField } from "@/components/ui";

export default function OfflinePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-12 sm:px-6">
      <div className="flex items-center gap-3">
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
        <h1 className="font-display text-4xl font-semibold uppercase tracking-[-0.02em] text-ink-deep">
          Off trail
        </h1>
      </div>
      <ContourField difficulty="Beginner" className="mt-5 h-24 w-full" />
      <p className="summary-measure mt-5 text-base text-ink-soft">
        Generating new routes needs a connection. The last route and your saved
        field notes are still on the home page.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 w-fit items-center bg-route-deep px-5 py-2 text-sm font-semibold text-paper transition-colors hover:bg-route"
      >
        Back to the guide
      </Link>
    </main>
  );
}
