"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function saveJob(jobId: string): Promise<{ ok: boolean; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "Sign in to save jobs" };
  }
  const userId = session.user.id;
  try {
    await prisma.savedJob.upsert({
      where: { userId_jobId: { userId, jobId } },
      create: { userId, jobId },
      update: {},
    });
    revalidatePath("/jobs");
    revalidatePath("/saved");
    revalidatePath("/jobs/[slug]", "page");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: e instanceof Error ? e.message : "Failed to save" };
  }
}

export async function unsaveJob(jobId: string): Promise<{ ok: boolean; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "Sign in first" };
  }
  try {
    await prisma.savedJob.deleteMany({
      where: { userId: session.user.id, jobId },
    });
    revalidatePath("/jobs");
    revalidatePath("/saved");
    revalidatePath("/jobs/[slug]", "page");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: e instanceof Error ? e.message : "Failed to unsave" };
  }
}

export async function getSavedJobIds(userId: string): Promise<string[]> {
  const rows = await prisma.savedJob.findMany({
    where: { userId },
    select: { jobId: true },
  });
  return rows.map((r) => r.jobId);
}
