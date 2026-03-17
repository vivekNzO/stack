"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

export type FilterValues = {
  q?: string;
  company?: string;
  page?: number;
  locationType?: string;
  location?: string;
  employmentType?: string;
  profile?: string;
  experienceMin?: number;
  salaryMin?: number;
  postedDate?: string;
};

const LOCATION_TYPES = [
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "onsite", label: "On-site" },
];

const EMPLOYMENT_TYPES = [
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "contract", label: "Contract" },
  { value: "internship", label: "Internship" },
  { value: "temporary", label: "Temporary" },
];

const PROFILES = [
  "Frontend",
  "Backend",
  "Full Stack",
  "DevOps",
  "Mobile",
  "Data",
  "Design",
  "Product",
];

const EXPERIENCE_BANDS = [
  { value: 0, label: "Any" },
  { value: 1, label: "1+ years" },
  { value: 2, label: "2+ years" },
  { value: 5, label: "5+ years" },
  { value: 10, label: "10+ years" },
];

const SALARY_BANDS = [
  { value: 0, label: "Any" },
  { value: 50000, label: "50k+" },
  { value: 100000, label: "100k+" },
  { value: 150000, label: "150k+" },
];

const POSTED_DATE_OPTIONS = [
  { value: "", label: "Any time" },
  { value: "24h", label: "Last 24 hours" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
];

function buildQuery(current: FilterValues, updates: Partial<FilterValues>): string {
  const q = new URLSearchParams();
  if (current.q) q.set("q", current.q);
  if ((updates.page ?? current.page) && (updates.page ?? current.page)! > 1) q.set("page", String(updates.page ?? current.page));
  const company = updates.company !== undefined ? updates.company : current.company;
  const locType = updates.locationType !== undefined ? updates.locationType : current.locationType;
  const loc = updates.location !== undefined ? updates.location : current.location;
  const emp = updates.employmentType !== undefined ? updates.employmentType : current.employmentType;
  const prof = updates.profile !== undefined ? updates.profile : current.profile;
  const exp = updates.experienceMin !== undefined ? updates.experienceMin : current.experienceMin;
  const sal = updates.salaryMin !== undefined ? updates.salaryMin : current.salaryMin;
  const posted = updates.postedDate !== undefined ? updates.postedDate : current.postedDate;
  if (current.q) q.set("q", current.q);
  if (company) q.set("company", company);
  if (locType) q.set("locationType", locType);
  if (loc) q.set("location", loc);
  if (emp) q.set("employmentType", emp);
  if (prof) q.set("profile", prof);
  if (exp != null && exp > 0) q.set("experienceMin", String(exp));
  if (sal != null && sal > 0) q.set("salaryMin", String(sal));
  if (posted) q.set("postedDate", posted);
  const s = q.toString();
  return s ? `?${s}` : "";
}

export function JobsFilters({ current }: { current: FilterValues }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const hasFilters =
    !!current.company ||
    current.locationType ||
    current.location ||
    current.employmentType ||
    current.profile ||
    (current.experienceMin != null && current.experienceMin > 0) ||
    (current.salaryMin != null && current.salaryMin > 0) ||
    !!current.postedDate;

  function setLocation(location: string) {
    const p = new URLSearchParams(searchParams?.toString() || "");
    if (location.trim()) p.set("location", location.trim());
    else p.delete("location");
    p.delete("page");
    const s = p.toString();
    router.push(s ? `/jobs?${s}` : "/jobs");
  }

  return (
    <div className="min-w-0 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-card sm:p-5">
      <div className="mb-3 text-sm font-medium text-gray-700">Filters</div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-3 sm:gap-x-3">
        {current.company && (
          <>
            <span className="text-sm text-gray-500">Company:</span>
            <Link
              href={`/jobs${buildQuery(current, { company: "", page: 1 })}`}
              className="rounded-full bg-accent/20 px-3 py-1 text-sm font-medium text-accent-hover hover:bg-accent/30"
            >
              {current.company} ×
            </Link>
            <span className="text-sm text-gray-400">|</span>
          </>
        )}
        <span className="text-sm text-gray-500">Location type:</span>
        {LOCATION_TYPES.map(({ value, label }) => (
          <Link
            key={value}
            href={`/jobs${buildQuery(current, { locationType: current.locationType === value ? undefined : value, page: 1 })}`}
            className={`rounded-full px-3 py-1 text-sm ${
              current.locationType === value
                ? "bg-accent text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {label}
          </Link>
        ))}

        <span className="w-full text-sm text-gray-500 sm:w-auto sm:ml-4">City/region:</span>
        <form
          className="inline-flex w-full min-w-0 max-w-[200px] sm:max-w-none sm:w-auto"
          onSubmit={(e) => {
            e.preventDefault();
            const input = (e.currentTarget.querySelector('input[name="location"]') as HTMLInputElement);
            setLocation(input?.value ?? "");
          }}
        >
          <input
            type="text"
            name="location"
            defaultValue={current.location}
            placeholder="e.g. San Francisco"
            className="min-w-0 flex-1 rounded-full border border-gray-200 px-3 py-1.5 text-sm focus:border-accent focus:ring-1 focus:ring-accent sm:w-36"
          />
          <button type="submit" className="ml-1 rounded-full px-2 py-1 text-sm text-accent hover:underline">
            Apply
          </button>
        </form>

        <span className="ml-4 text-sm text-gray-500">Type:</span>
        {EMPLOYMENT_TYPES.map(({ value, label }) => (
          <Link
            key={value}
            href={`/jobs${buildQuery(current, { employmentType: current.employmentType === value ? undefined : value, page: 1 })}`}
            className={`rounded-full px-3 py-1 text-sm ${
              current.employmentType === value
                ? "bg-accent text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {label}
          </Link>
        ))}

        <span className="ml-4 text-sm text-gray-500">Profile:</span>
        {PROFILES.map((p) => (
          <Link
            key={p}
            href={`/jobs${buildQuery(current, { profile: current.profile === p ? undefined : p, page: 1 })}`}
            className={`rounded-full px-3 py-1 text-sm ${
              current.profile === p
                ? "bg-accent text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {p}
          </Link>
        ))}

        <span className="ml-4 text-sm text-gray-500">Experience:</span>
        {EXPERIENCE_BANDS.map(({ value, label }) => (
          <Link
            key={value}
            href={`/jobs${buildQuery(current, { experienceMin: current.experienceMin === value ? undefined : value, page: 1 })}`}
            className={`rounded-full px-3 py-1 text-sm ${
              current.experienceMin === value
                ? "bg-accent text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {label}
          </Link>
        ))}

        <span className="ml-4 text-sm text-gray-500">Min salary:</span>
        {SALARY_BANDS.map(({ value, label }) => (
          <Link
            key={value}
            href={`/jobs${buildQuery(current, { salaryMin: current.salaryMin === value ? undefined : value, page: 1 })}`}
            className={`rounded-full px-3 py-1 text-sm ${
              current.salaryMin === value
                ? "bg-accent text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {label}
          </Link>
        ))}

        <span className="ml-4 text-sm text-gray-500">Posted:</span>
        {POSTED_DATE_OPTIONS.map(({ value, label }) => (
          <Link
            key={value || "any"}
            href={`/jobs${buildQuery(current, { postedDate: value, page: 1 })}`}
            className={`rounded-full px-3 py-1 text-sm ${
              (current.postedDate || "") === value
                ? "bg-accent text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {label}
          </Link>
        ))}

        {hasFilters && (
          <Link
            href="/jobs"
            className="ml-auto rounded-full px-3 py-1 text-sm text-gray-600 hover:underline"
          >
            Clear all
          </Link>
        )}
      </div>
    </div>
  );
}
