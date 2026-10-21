import { prisma } from "@/lib/prisma";
import { createModeAction } from "@/server/actions/modes";

export default async function ModesPage() {
  const modes = await prisma.mode.findMany({
    orderBy: [{ isCurrent: "desc" }, { createdAt: "desc" }],
  });

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12 space-y-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight">Modes</h1>
        <p className="text-muted-foreground">Light one mode at a time.</p>
      </header>

      <form action={createModeAction} className="flex gap-2">
        <input
          name="name"
          placeholder="Developer / Code"
          className="flex-1 rounded-md border px-3 py-2"
        />
        <button
          type="submit"
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
        >
          Create Mode
        </button>
      </form>

      <ul className="space-y-3">
        {modes.map((mode) => (
          <li
            key={mode.id}
            className={`rounded-lg border p-4 ${mode.isCurrent ? "border-primary bg-muted" : "opacity-60"}`}
          >
            <h2 className="font-medium">{mode.name}</h2>
            {mode.isCurrent && (
              <p className="text-sm text-muted-foreground">Current</p>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
