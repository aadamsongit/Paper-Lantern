"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

function optionalField(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  return value || null;
}

export async function upsertReEntryNoteAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  if (!projectId) return;

  const fields = {
    whereLeftOff: optionalField(formData, "whereLeftOff"),
    nextStep: optionalField(formData, "nextStep"),
    blockers: optionalField(formData, "blockers"),
    links: optionalField(formData, "links"),
  };

  // Saving with every field empty is a no-op (spec 006).
  if (Object.values(fields).every((value) => value === null)) return;

  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) return;

  await prisma.reEntryNote.upsert({
    where: { projectId },
    create: { projectId, ...fields },
    update: fields,
  });

  revalidatePath("/modes");
  revalidatePath("/");
}
