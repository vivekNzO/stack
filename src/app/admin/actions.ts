"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { slugify, makeUniqueSlug } from "@/lib/slug";
import { sanitizeJobDescription } from "@/lib/sanitize";
import { jobFormSchema } from "@/lib/validations/job";

function toOptionalString(s: string | undefined | null): string | null {
  if (s === undefined || s === null || s === "") return null;
  return s;
}

function toOptionalInt(n: number | undefined | null): number | null {
  if (n === undefined || n === null || Number.isNaN(n)) return null;
  return Math.floor(Number(n));
}

export type ActionResult = { ok: true; slug?: string } | { ok: false; error: string };

export async function createJob(formData: FormData): Promise<ActionResult> {
  const raw: Record<string, unknown> = {};
  formData.forEach((v, k) => {
    if (k === "showSalary" || k === "validThrough") return;
    raw[k] = v === "" ? undefined : v;
  });
  raw.showSalary = formData.get("showSalary") === "on" || formData.get("showSalary") === "true";
  const validThrough = formData.get("validThrough");
  raw.validThrough = validThrough && String(validThrough).trim() ? validThrough : undefined;

  const parsed = jobFormSchema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.flatten().fieldErrors;
    const msg = Object.entries(first)
      .map(([k, v]) => `${k}: ${Array.isArray(v) ? v[0] : v}`)
      .join("; ");
    return { ok: false, error: msg };
  }

  const data = parsed.data;
  const description = sanitizeJobDescription(data.description);
  const baseSlug = slugify(data.title, data.company);
  const existing = await prisma.job.findMany({ where: { slug: { not: null } }, select: { slug: true } });
  const slugs = existing.map((j: { slug: string | null }) => j.slug).filter((s: string | null): s is string => s != null);
  const slug = makeUniqueSlug(baseSlug, slugs);

  try {
    await prisma.job.create({
      data: {
        title: data.title,
        company: data.company,
        applyUrl: data.applyUrl,
        description,
        location: toOptionalString(data.location),
        locationType: toOptionalString(data.locationType as string) as "remote" | "hybrid" | "onsite" | null,
        experienceMin: toOptionalInt(data.experienceMin ?? undefined),
        experienceMax: toOptionalInt(data.experienceMax ?? undefined),
        employmentType: toOptionalString(data.employmentType as string),
        salaryMin: data.salaryMin != null ? data.salaryMin : null,
        salaryMax: data.salaryMax != null ? data.salaryMax : null,
        salaryCurrency: toOptionalString(data.salaryCurrency),
        salaryDisplay: toOptionalString(data.salaryDisplay),
        showSalary: data.showSalary,
        profile: toOptionalString(data.profile),
        industry: toOptionalString(data.industry),
        skills: data.skills ?? [],
        education: toOptionalString(data.education),
        benefits: toOptionalString(data.benefits),
        companyLogo: data.companyLogo ?? null,
        featureImage: data.featureImage ?? null,
        companyWebsite: data.companyWebsite ?? null,
        tags: data.tags ?? [],
        sourceUrl: data.sourceUrl ?? null,
        status: data.status,
        validThrough: data.validThrough ?? null,
        slug,
      },
    });
    revalidatePath("/jobs");
    revalidatePath("/admin");
    return { ok: true, slug };
  } catch (e) {
    console.error(e);
    return { ok: false, error: e instanceof Error ? e.message : "Failed to create job" };
  }
}

export async function updateJob(id: string, formData: FormData): Promise<ActionResult> {
  const raw: Record<string, unknown> = {};
  formData.forEach((v, k) => {
    if (k === "showSalary" || k === "validThrough") return;
    raw[k] = v === "" ? undefined : v;
  });
  raw.showSalary = formData.get("showSalary") === "on" || formData.get("showSalary") === "true";
  const validThrough = formData.get("validThrough");
  raw.validThrough = validThrough && String(validThrough).trim() ? validThrough : undefined;

  const parsed = jobFormSchema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.flatten().fieldErrors;
    const msg = Object.entries(first)
      .map(([k, v]) => `${k}: ${Array.isArray(v) ? v[0] : v}`)
      .join("; ");
    return { ok: false, error: msg };
  }

  const data = parsed.data;
  const description = sanitizeJobDescription(data.description);
  const baseSlug = slugify(data.title, data.company);
  const existing = await prisma.job.findMany({ where: { slug: { not: null }, id: { not: id } }, select: { slug: true } });
  const slugs = existing.map((j: { slug: string | null }) => j.slug).filter((s: string | null): s is string => s != null);
  const slug = makeUniqueSlug(baseSlug, slugs);

  try {
    await prisma.job.update({
      where: { id },
      data: {
        title: data.title,
        company: data.company,
        applyUrl: data.applyUrl,
        description,
        location: toOptionalString(data.location),
        locationType: toOptionalString(data.locationType as string) as "remote" | "hybrid" | "onsite" | null,
        experienceMin: toOptionalInt(data.experienceMin ?? undefined),
        experienceMax: toOptionalInt(data.experienceMax ?? undefined),
        employmentType: toOptionalString(data.employmentType as string),
        salaryMin: data.salaryMin != null ? data.salaryMin : null,
        salaryMax: data.salaryMax != null ? data.salaryMax : null,
        salaryCurrency: toOptionalString(data.salaryCurrency),
        salaryDisplay: toOptionalString(data.salaryDisplay),
        showSalary: data.showSalary,
        profile: toOptionalString(data.profile),
        industry: toOptionalString(data.industry),
        skills: data.skills ?? [],
        education: toOptionalString(data.education),
        benefits: toOptionalString(data.benefits),
        companyLogo: data.companyLogo ?? null,
        featureImage: data.featureImage ?? null,
        companyWebsite: data.companyWebsite ?? null,
        tags: data.tags ?? [],
        sourceUrl: data.sourceUrl ?? null,
        status: data.status,
        validThrough: data.validThrough ?? null,
        slug,
      },
    });
    revalidatePath("/jobs");
    revalidatePath("/admin");
    revalidatePath(`/jobs/${slug}`);
    return { ok: true, slug };
  } catch (e) {
    console.error(e);
    return { ok: false, error: e instanceof Error ? e.message : "Failed to update job" };
  }
}

export async function deleteJob(id: string): Promise<ActionResult> {
  try {
    await prisma.job.delete({ where: { id } });
    revalidatePath("/jobs");
    revalidatePath("/admin");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: e instanceof Error ? e.message : "Failed to delete job" };
  }
}

export async function deleteJobFormAction(formData: FormData): Promise<ActionResult> {
  const id = formData.get("id");
  if (typeof id !== "string" || !id) return { ok: false, error: "Missing job id" };
  return deleteJob(id);
}

export async function bulkUpdateStatus(ids: string[], status: "active" | "draft" | "expired"): Promise<ActionResult> {
  if (!ids.length) return { ok: false, error: "No jobs selected" };
  try {
    await prisma.job.updateMany({
      where: { id: { in: ids } },
      data: { status },
    });
    revalidatePath("/jobs");
    revalidatePath("/admin");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: e instanceof Error ? e.message : "Bulk update failed" };
  }
}

export async function bulkDelete(ids: string[]): Promise<ActionResult> {
  if (!ids.length) return { ok: false, error: "No jobs selected" };
  try {
    await prisma.job.deleteMany({
      where: { id: { in: ids } },
    });
    revalidatePath("/jobs");
    revalidatePath("/admin");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: e instanceof Error ? e.message : "Bulk delete failed" };
  }
}
