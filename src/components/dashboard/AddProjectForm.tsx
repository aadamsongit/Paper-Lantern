import { createProjectAction } from "@/server/actions/projects";

export function AddProjectForm({ modeId }: { modeId: string }) {
  return (
    <form action={createProjectAction} className="mt-6 flex gap-2">
      <input type="hidden" name="modeId" value={modeId} />
      <label htmlFor="new-project" className="sr-only">
        New project
      </label>
      <input
        id="new-project"
        name="title"
        placeholder="New project title"
        autoComplete="off"
        className="flex-1 rounded-xl border border-glow/15 bg-panel/80 px-4 py-2.5 text-sm text-paper placeholder:text-faded focus:outline-none focus:ring-1 focus:ring-glow/40"
      />
      <button
        type="submit"
        className="rounded-xl px-4 py-2.5 text-sm text-glow transition-colors hover:bg-lit"
      >
        + Add project
      </button>
    </form>
  );
}
