"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function createProjectAction(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const modeId = String(formData.get("modeId") ?? "");

  if (!title || !modeId) return;

  const mode = await prisma.mode.findUnique({ where: { id: modeId } });
  if (!mode) return;

  await prisma.project.create({
    data: { title, modeId },
  });

  revalidatePath("/modes");
  revalidatePath("/");
}
