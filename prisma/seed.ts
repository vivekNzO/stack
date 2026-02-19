import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const job = await prisma.job.upsert({
    where: { slug: "senior-frontend-engineer-acme" },
    update: {},
    create: {
      title: "Senior Frontend Engineer",
      company: "Acme Corp",
      applyUrl: "https://example.com/apply",
      description: `We're looking for a Senior Frontend Engineer to join our team.

**Responsibilities:**
- Build responsive, accessible UIs with React/Next.js
- Collaborate with design and backend teams
- Mentor junior developers

**Requirements:**
- 5+ years of experience with React
- Strong TypeScript skills
- Experience with modern tooling`,
      location: "San Francisco",
      locationType: "hybrid",
      experienceMin: 5,
      employmentType: "full-time",
      salaryDisplay: "$150k - $200k",
      showSalary: true,
      profile: "Frontend",
      industry: "SaaS",
      status: "active",
      slug: "senior-frontend-engineer-acme",
    },
  });

  console.log("Seeded job:", job.title);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
