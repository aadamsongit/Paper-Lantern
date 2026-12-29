import { prisma } from "@/lib/prisma";
import { createModeAction, setCurrentModeAction } from "@/server/actions/modes";

export async function Sidebar() {
  const modes = await prisma.mode.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <aside className="sticky top-4 m-4 flex h-[calc(100vh-2rem)] w-62 shrink-0 flex-col rounded-[20px] bg-panel p-4">
      <p className="px-2 pt-2 text-base font-semibold text-paper">Paper Lantern</p>

      <nav aria-label="Modes" className="mt-10">
        <p className="px-2 text-[11px] tracking-wider text-faded">MODES</p>
        <ul className="mt-2 space-y-2">
          {modes.map((mode) => (
            <li key={mode.id}>
              {mode.isCurrent ? (
                <p
                  aria-current="true"
                  className="rounded-xl bg-lit px-4 py-3 text-sm font-semibold text-glow"
                >
                  {mode.name}
                </p>
              ) : (
                <form action={setCurrentModeAction}>
                  <input type="hidden" name="modeId" value={mode.id} />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-panel-raised/70 px-4 py-2.5 text-left text-sm text-dim transition-colors hover:text-paper"
                  >
                    {mode.name}
                  </button>
                </form>
              )}
            </li>
          ))}
        </ul>

        <form action={createModeAction} className="mt-4">
          <label htmlFor="new-mode" className="sr-only">
            New mode
          </label>
          <input
            id="new-mode"
            name="name"
            placeholder="+  New mode"
            autoComplete="off"
            className="w-full rounded-xl bg-panel-raised/70 px-4 py-2.5 text-sm text-paper placeholder:text-faded focus:outline-none focus:ring-1 focus:ring-glow/40"
          />
        </form>
      </nav>
    </aside>
  );
}
