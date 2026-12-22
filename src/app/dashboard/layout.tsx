import { connection } from "next/server";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Render on each request: modes and projects change outside this page (other tabs, devices, seeds).
  await connection();

  return (
    <div className="relative flex min-h-screen bg-ink">
      {/* Lantern light, falling from above the content column */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_60%_70%_at_58%_-10%,rgba(224,138,60,0.32),rgba(180,86,30,0.14)_45%,transparent_75%)]"
      />
      <Sidebar />
      <main className="relative flex-1 px-8 py-9">
        <div className="mx-auto w-full max-w-[880px]">{children}</div>
      </main>
    </div>
  );
}
