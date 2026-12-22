"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function createModeAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();

  if (!name) return;

  await prisma.mode.create({
    data: { name },
  });

  revalidatePath("/dashboard", "layout");
}

export async function setCurrentModeAction(formData: FormData) {
  const modeId = String(formData.get("modeId") ?? "");

  if (!modeId) return;

  await prisma.$transaction([
    prisma.mode.updateMany({
      data: {
        isCurrent: false,
      },
    }),
    prisma.mode.update({
      where: {
        id: modeId,
      },
      data: {
        isCurrent: true,
      },
    }),
  ]);

  revalidatePath("/dashboard", "layout");
}
