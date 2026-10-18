import Link from "next/link";

export default function OfflinePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-3xl font-semibold">You&apos;re offline</h1>
      <p className="max-w-md text-slate-400">
        IdeyaMo needs a connection to generate new ideas. Your last result and
        saved history are still available on the home page.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-sky-500 px-4 py-2 font-medium text-slate-950 hover:bg-sky-400"
      >
        Back to home
      </Link>
    </main>
  );
}
