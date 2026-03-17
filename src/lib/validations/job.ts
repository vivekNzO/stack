import { z } from "zod";

const urlSchema = z
  .string()
  .url("Must be a valid URL")
  .refine((s) => s.startsWith("https://") || s.startsWith("http://"), {
    message: "URL must use https or http",
  });

export const jobFormSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  company: z.string().min(1, "Company is required").max(255),
  applyUrl: urlSchema,
  description: z.string().min(1, "Description is required"),
  location: z.string().max(255).optional().or(z.literal("")),
  locationType: z.enum(["remote", "hybrid", "onsite"]).optional().or(z.literal("")),
  experienceMin: z.coerce.number().int().min(0).optional().nullable(),
  experienceMax: z.coerce.number().int().min(0).optional().nullable(),
  employmentType: z
    .enum(["full-time", "part-time", "contract", "internship", "temporary"])
    .optional()
    .or(z.literal("")),
  salaryMin: z.coerce.number().min(0).optional().nullable(),
  salaryMax: z.coerce.number().min(0).optional().nullable(),
  salaryCurrency: z.string().max(3).optional().or(z.literal("")),
  salaryDisplay: z.string().max(100).optional().or(z.literal("")),
  showSalary: z.boolean().default(true),
  profile: z.string().max(100).optional().or(z.literal("")),
  industry: z.string().max(100).optional().or(z.literal("")),
  skills: z.string().optional().transform((s) => (s ? s.split(",").map((x) => x.trim()).filter(Boolean) : [])),
  education: z.string().optional().or(z.literal("")),
  benefits: z.string().optional().or(z.literal("")),
  companyLogo: z.union([z.string().url(), z.literal("")]).transform((s) => s || undefined),
  featureImage: z.union([z.string().url(), z.literal("")]).transform((s) => s || undefined),
  companyWebsite: z.union([urlSchema, z.literal("")]).transform((s) => s || undefined),
  tags: z.string().optional().transform((s) => (s ? s.split(",").map((x) => x.trim()).filter(Boolean) : [])),
  sourceUrl: z.union([urlSchema, z.literal("")]).transform((s) => s || undefined),
  status: z.enum(["active", "expired", "draft"]).default("active"),
  validThrough: z.coerce.date().optional().nullable(),
});

export type JobFormValues = z.infer<typeof jobFormSchema>;
