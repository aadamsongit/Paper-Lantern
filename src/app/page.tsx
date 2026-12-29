import Link from "next/link";

// Placeholder until slice 8 (the turning lantern landing page).
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight text-paper">Paper Lantern</h1>
      <p className="text-faded">Light one mode at a time.</p>
      <Link
        href="/dashboard"
        className="rounded-full border border-glow/30 px-5 py-2 text-sm text-glow transition-colors hover:bg-lit"
      >
        Open dashboard
      </Link>
    </main>
  );
}
