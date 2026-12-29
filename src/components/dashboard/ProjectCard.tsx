import type { Project, ReEntryNote } from "../../../prisma/generated/client";

export function ProjectCard({ project }: { project: Project & { reEntryNote: ReEntryNote | null } }) {
  return (
    <article className="h-45 rounded-2xl border border-glow/20 bg-paper/4 p-5">
      <h3 className="text-[15px] font-semibold text-paper">{project.title}</h3>
      <p className="mt-2 line-clamp-4 text-[13px] text-faded">
        {project.reEntryNote?.whereLeftOff ?? "No re-entry note yet."}
      </p>
    </article>
  );
}
