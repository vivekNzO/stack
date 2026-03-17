"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createJob, updateJob, type ActionResult } from "./actions";

export type JobForForm = {
  id: string;
  title: string;
  company: string;
  applyUrl: string;
  description: string;
  location: string | null;
  locationType: string | null;
  experienceMin: number | null;
  experienceMax: number | null;
  employmentType: string | null;
  salaryMin: unknown;
  salaryMax: unknown;
  salaryCurrency: string | null;
  salaryDisplay: string | null;
  showSalary: boolean;
  profile: string | null;
  industry: string | null;
  skills: string[];
  education: string | null;
  benefits: string | null;
  companyLogo: string | null;
  featureImage: string | null;
  companyWebsite: string | null;
  tags: string[];
  sourceUrl: string | null;
  status: string;
  validThrough: Date | null;
};

type JobFormProps = {
  job?: JobForForm | null;
  mode: "create" | "edit";
};

const empty = {
  title: "",
  company: "",
  applyUrl: "",
  description: "",
  location: "",
  locationType: "",
  experienceMin: "",
  experienceMax: "",
  employmentType: "",
  salaryMin: "",
  salaryMax: "",
  salaryCurrency: "USD",
  salaryDisplay: "",
  showSalary: true,
  profile: "",
  industry: "",
  skills: "",
  education: "",
  benefits: "",
  companyLogo: "",
  featureImage: "",
  companyWebsite: "",
  tags: "",
  sourceUrl: "",
  status: "active",
  validThrough: "",
};

function jobToForm(job: JobForForm): Record<string, string | boolean> {
  return {
    title: job.title,
    company: job.company,
    applyUrl: job.applyUrl,
    description: job.description,
    location: job.location ?? "",
    locationType: job.locationType ?? "",
    experienceMin: job.experienceMin != null ? String(job.experienceMin) : "",
    experienceMax: job.experienceMax != null ? String(job.experienceMax) : "",
    employmentType: job.employmentType ?? "",
    salaryMin: job.salaryMin != null ? String(job.salaryMin) : "",
    salaryMax: job.salaryMax != null ? String(job.salaryMax) : "",
    salaryCurrency: job.salaryCurrency ?? "USD",
    salaryDisplay: job.salaryDisplay ?? "",
    showSalary: job.showSalary,
    profile: job.profile ?? "",
    industry: job.industry ?? "",
    skills: job.skills?.length ? job.skills.join(", ") : "",
    education: job.education ?? "",
    benefits: job.benefits ?? "",
    companyLogo: job.companyLogo ?? "",
    featureImage: job.featureImage ?? "",
    companyWebsite: job.companyWebsite ?? "",
    tags: job.tags?.length ? job.tags.join(", ") : "",
    sourceUrl: job.sourceUrl ?? "",
    status: job.status,
    validThrough: job.validThrough ? job.validThrough.toISOString().slice(0, 10) : "",
  };
}

export function JobForm({ job, mode }: JobFormProps) {
  const isEdit = mode === "edit" && job;
  const initial = (isEdit && job ? jobToForm(job) : empty) as Record<string, string> & { showSalary: boolean };

  const [state, formAction] = useActionState<ActionResult | null, FormData>(
    async (_prev, formData) => {
      if (isEdit && job) {
        return updateJob(job.id, formData);
      }
      return createJob(formData);
    },
    null
  );

  return (
    <form action={formAction} className="space-y-6" noValidate>
      {state?.ok === false && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {state.error}
        </div>
      )}
      {state?.ok === true && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          {isEdit ? "Job updated." : "Job created."}
          {state.slug && (
            <a href={`/jobs/${state.slug}`} className="ml-2 underline">
              View →
            </a>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Job title *
          </label>
          <input
            id="title"
            name="title"
            defaultValue={initial.title}
            required
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700">
            Company *
          </label>
          <input
            id="company"
            name="company"
            defaultValue={initial.company}
            required
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      <div>
        <label htmlFor="applyUrl" className="block text-sm font-medium text-gray-700">
          Apply URL *
        </label>
        <input
          id="applyUrl"
          name="applyUrl"
          type="url"
          defaultValue={initial.applyUrl}
          required
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description *
        </label>
        <textarea
          id="description"
          name="description"
          rows={8}
          defaultValue={initial.description}
          required
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700">
            Location
          </label>
          <input
            id="location"
            name="location"
            defaultValue={initial.location}
            placeholder="e.g. San Francisco, Remote"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
        <div>
          <label htmlFor="locationType" className="block text-sm font-medium text-gray-700">
            Location type
          </label>
          <select
            id="locationType"
            name="locationType"
            defaultValue={initial.locationType}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          >
            <option value="">—</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">On-site</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="experienceMin" className="block text-sm font-medium text-gray-700">
            Experience min (years)
          </label>
          <input
            id="experienceMin"
            name="experienceMin"
            type="number"
            min={0}
            defaultValue={initial.experienceMin}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
        <div>
          <label htmlFor="experienceMax" className="block text-sm font-medium text-gray-700">
            Experience max (years)
          </label>
          <input
            id="experienceMax"
            name="experienceMax"
            type="number"
            min={0}
            defaultValue={initial.experienceMax}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      <div>
        <label htmlFor="employmentType" className="block text-sm font-medium text-gray-700">
          Employment type
        </label>
        <select
          id="employmentType"
          name="employmentType"
          defaultValue={initial.employmentType}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        >
          <option value="">—</option>
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="contract">Contract</option>
          <option value="internship">Internship</option>
          <option value="temporary">Temporary</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="salaryMin" className="block text-sm font-medium text-gray-700">
            Salary min
          </label>
          <input
            id="salaryMin"
            name="salaryMin"
            type="number"
            min={0}
            step="0.01"
            defaultValue={initial.salaryMin}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
        <div>
          <label htmlFor="salaryMax" className="block text-sm font-medium text-gray-700">
            Salary max
          </label>
          <input
            id="salaryMax"
            name="salaryMax"
            type="number"
            min={0}
            step="0.01"
            defaultValue={initial.salaryMax}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="salaryCurrency" className="block text-sm font-medium text-gray-700">
            Salary currency
          </label>
          <input
            id="salaryCurrency"
            name="salaryCurrency"
            defaultValue={initial.salaryCurrency}
            placeholder="USD"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
        <div>
          <label htmlFor="salaryDisplay" className="block text-sm font-medium text-gray-700">
            Salary display (e.g. $120k–150k)
          </label>
          <input
            id="salaryDisplay"
            name="salaryDisplay"
            defaultValue={initial.salaryDisplay}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          id="showSalary"
          name="showSalary"
          type="checkbox"
          defaultChecked={initial.showSalary}
          className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent"
        />
        <label htmlFor="showSalary" className="text-sm text-gray-700">
          Show salary on listing
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="profile" className="block text-sm font-medium text-gray-700">
            Profile (e.g. Frontend, Backend)
          </label>
          <input
            id="profile"
            name="profile"
            defaultValue={initial.profile}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
        <div>
          <label htmlFor="industry" className="block text-sm font-medium text-gray-700">
            Industry
          </label>
          <input
            id="industry"
            name="industry"
            defaultValue={initial.industry}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      <div>
        <label htmlFor="skills" className="block text-sm font-medium text-gray-700">
          Skills (comma-separated)
        </label>
        <input
          id="skills"
          name="skills"
          defaultValue={initial.skills}
          placeholder="React, TypeScript, Node.js"
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      <div>
        <label htmlFor="education" className="block text-sm font-medium text-gray-700">
          Education
        </label>
        <input
          id="education"
          name="education"
          defaultValue={initial.education}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      <div>
        <label htmlFor="benefits" className="block text-sm font-medium text-gray-700">
          Benefits
        </label>
        <textarea
          id="benefits"
          name="benefits"
          rows={2}
          defaultValue={initial.benefits}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="companyLogo" className="block text-sm font-medium text-gray-700">
            Company logo URL
          </label>
          <input
            id="companyLogo"
            name="companyLogo"
            type="url"
            defaultValue={initial.companyLogo}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
        <div>
          <label htmlFor="featureImage" className="block text-sm font-medium text-gray-700">
            Feature image URL
          </label>
          <input
            id="featureImage"
            name="featureImage"
            type="url"
            defaultValue={initial.featureImage}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      <div>
        <label htmlFor="companyWebsite" className="block text-sm font-medium text-gray-700">
          Company website URL
        </label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="url"
          defaultValue={initial.companyWebsite}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      <div>
        <label htmlFor="tags" className="block text-sm font-medium text-gray-700">
          Tags (comma-separated)
        </label>
        <input
          id="tags"
          name="tags"
          defaultValue={initial.tags}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      <div>
        <label htmlFor="sourceUrl" className="block text-sm font-medium text-gray-700">
          Source URL (original listing)
        </label>
        <input
          id="sourceUrl"
          name="sourceUrl"
          type="url"
          defaultValue={initial.sourceUrl}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700">
          Status
        </label>
        <select
          id="status"
          name="status"
          defaultValue={initial.status}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        >
          <option value="active">Active</option>
          <option value="draft">Draft</option>
          <option value="expired">Expired</option>
        </select>
      </div>

      <div>
        <label htmlFor="validThrough" className="block text-sm font-medium text-gray-700">
          Valid through (expiry date)
        </label>
        <input
          id="validThrough"
          name="validThrough"
          type="date"
          defaultValue={initial.validThrough}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-accent focus:ring-1 focus:ring-accent"
        />
      </div>

      <div className="flex gap-3 border-t pt-6">
        <JobFormSubmitButton isEdit={!!isEdit} />
        <a
          href="/admin"
          className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}

function JobFormSubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-accent px-4 py-2 font-medium text-white hover:bg-accent-hover disabled:opacity-50"
    >
      {pending ? (isEdit ? "Updating…" : "Creating…") : isEdit ? "Update job" : "Create job"}
    </button>
  );
}
