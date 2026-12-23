import { prisma } from "@/lib/prisma";
import { ModeHeader } from "@/components/dashboard/ModeHeader";
import { ProjectList } from "@/components/dashboard/ProjectList";

export default async function DashboardPage() {
  // One query for the lit mode, its projects and their re-entry notes (no N+1).
  const mode = await prisma.mode.findFirst({
    where: { isCurrent: true },
    include: {
      projects: {
        orderBy: { createdAt: "desc" },
        include: { reEntryNote: true },
      },
    },
  });

  if (!mode) {
    return (
      <section className="pt-24">
        <h1 className="text-3xl font-semibold text-paper">No mode is lit</h1>
        <p className="mt-2 text-faded">Choose a mode in the sidebar, or create one, to light it.</p>
      </section>
    );
  }

  return (
    <>
      <p className="text-[13px] text-faded">Modes / {mode.name}</p>
      <ModeHeader mode={mode} projects={mode.projects} />
      <ProjectList modeId={mode.id} projects={mode.projects} />
    </>
  );
}
