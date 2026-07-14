import { prisma } from "@/lib/prisma";
import { createModeAction } from "@/server/actions/modes";

export default async function ModesPage() {
  const modes = await prisma.mode.findMany({
    orderBy: [{ isCurrent: "desc" }, { createdAt: "desc" }],
  });

  return (
    <main>
      <h1>Modes</h1>

      <form action={createModeAction}>
        <input name="name" placeholder="Developer / Code" />
        <button type="submit">Create Mode</button>
      </form>

      {modes.map((mode) => (
        <section key={mode.id}>
          <h2>
            {mode.name}
            {mode.isCurrent ? " — Current" : ""}
          </h2>
        </section>
      ))}
    </main>
  );
}
