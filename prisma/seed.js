/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require('@prisma/client');
const data = require('./mock-data.json');
const prisma = new PrismaClient();

async function main() {
  const clerkId =
    process.env.CLERK_USER_ID || 'user_3FRrVoRli0uPeieYvIdMyWNaPFB';
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  const jobs = data.map((job, index) => {
    const daysAgo = index * 5 + (index % 4);
    const createdAt = job.createdAt
      ? new Date(job.createdAt)
      : new Date(now - daysAgo * dayMs);

    return {
      ...job,
      clerkId,
      createdAt,
    };
  });

  await prisma.job.createMany({
    data: jobs,
  });

  console.log(`Zasianych rekordów dla użytkownika ${clerkId}: ${jobs.length}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });