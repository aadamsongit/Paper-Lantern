import type { Project, ReEntryNote } from "../../../prisma/generated/client";
import { ProjectCard } from "./ProjectCard";
import { AddProjectForm } from "./AddProjectForm";

type ProjectWithNote = Project & { reEntryNote: ReEntryNote | null };

export function ProjectList({ modeId, projects }: { modeId: string; projects: ProjectWithNote[] }) {
  return (
    <section aria-labelledby="projects-heading" className="mt-20">
      <div className="flex items-baseline justify-between">
        <h2 id="projects-heading" className="text-lg font-semibold text-paper">
          Projects
        </h2>
      </div>

      {projects.length === 0 ? (
        <p className="mt-6 text-faded">No projects in this mode yet. Add one below.</p>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}

      <AddProjectForm modeId={modeId} />
    </section>
  );
}
