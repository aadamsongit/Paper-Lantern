import type { Mode, Project } from "../../../prisma/generated/client";

export function ModeHeader({ mode, projects }: { mode: Mode; projects: Project[] }) {
  const active = projects.filter((p) => p.status === "ACTIVE").length;
  const parked = projects.filter((p) => p.status === "PARKED").length;

  return (
    <header className="mt-[72px]">
      <p className="text-[13px] text-glow">Current mode</p>
      <h1 className="mt-2 text-[44px] font-semibold leading-tight tracking-tight text-paper">
        {mode.name}
      </h1>
      <p className="mt-2 text-[15px] text-faded">
        {active} active {active === 1 ? "project" : "projects"}
        {parked > 0 && ` · ${parked} parked`}
      </p>
    </header>
  );
}
