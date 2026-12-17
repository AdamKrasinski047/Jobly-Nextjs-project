'use server';

import prisma from './db';
import { auth } from '@clerk/nextjs/server';
import {
  JobType,
  JobStatus,
  JobMode,
  JobSortOption,
  StatsSummaryType,
  CreateAndEditJobType,
  createAndEditJobSchema,
} from './types';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { Prisma } from '@prisma/client';
import dayjs from 'dayjs';
import 'dayjs/locale/pl';
import { isClerkConfigured, isDatabaseConfigured } from './env';
import {
  createDemoJob,
  deleteDemoJob,
  getDemoJobs,
  getSingleDemoJob,
  updateDemoJob,
} from './demo-store';

dayjs.locale('pl');

async function authenticateAndRedirect(): Promise<string> {
  if (!isClerkConfigured()) {
    return 'demo-user';
  }
  const { userId } = await auth();
  if (!userId) {
    redirect('/');
  }
  return userId;
}

export async function createJobAction(
  values: CreateAndEditJobType
): Promise<JobType | null> {
  const userId = await authenticateAndRedirect();
  try {
    const parsed = createAndEditJobSchema.parse(values);

    const job: JobType = isDatabaseConfigured()
      ? await prisma.job.create({
          data: {
            ...parsed,
            clerkId: userId,
          },
        })
      : createDemoJob(userId, parsed);

    revalidatePath('/jobs');
    revalidatePath('/stats');
    return job;
  } catch (error) {
    console.error('Błąd podczas tworzenia aplikacji:', error);
    return null;
  }
}

export type GetAllJobsActionTypes = {
  search?: string;
  jobStatus?: string;
  jobMode?: string;
  sort?: JobSortOption;
  page?: number;
  limit?: number;
};

function getOrderBy(sort: JobSortOption = 'newest'): Prisma.JobOrderByWithRelationInput {
  switch (sort) {
    case 'oldest':
      return { createdAt: 'asc' };
    case 'position-asc':
      return { position: 'asc' };
    case 'company-asc':
      return { company: 'asc' };
    case 'newest':
    default:
      return { createdAt: 'desc' };
  }
}

function filterAndSortDemoJobs(
  jobs: JobType[],
  {
    search,
    jobStatus,
    jobMode,
    sort = 'newest',
  }: Omit<GetAllJobsActionTypes, 'page' | 'limit'>
): JobType[] {
  const normalizedSearch = search?.trim().toLowerCase() || '';
  const filtered = jobs.filter((job) => {
    if (jobStatus && jobStatus !== 'all' && job.status !== jobStatus) {
      return false;
    }
    if (jobMode && jobMode !== 'all' && job.mode !== jobMode) {
      return false;
    }
    if (normalizedSearch) {
      const haystack = `${job.position} ${job.company} ${job.location}`.toLowerCase();
      if (!haystack.includes(normalizedSearch)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case 'position-asc':
        return a.position.localeCompare(b.position, 'pl');
      case 'company-asc':
        return a.company.localeCompare(b.company, 'pl');
      case 'newest':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });
}

function buildWhereClause(
  userId: string,
  { search, jobStatus, jobMode }: Pick<GetAllJobsActionTypes, 'search' | 'jobStatus' | 'jobMode'>
): Prisma.JobWhereInput {
  const trimmedSearch = search?.trim();
  const whereClause: Prisma.JobWhereInput = {
    clerkId: userId,
  };

  if (trimmedSearch) {
    whereClause.OR = [
      { position: { contains: trimmedSearch, mode: 'insensitive' } },
      { company: { contains: trimmedSearch, mode: 'insensitive' } },
      { location: { contains: trimmedSearch, mode: 'insensitive' } },
    ];
  }

  if (jobStatus && jobStatus !== 'all') {
    whereClause.status = jobStatus;
  }

  if (jobMode && jobMode !== 'all') {
    whereClause.mode = jobMode;
  }

  return whereClause;
}

export async function getAllJobsAction({
  search,
  jobStatus,
  jobMode,
  sort = 'newest',
  page = 1,
  limit = 10,
}: GetAllJobsActionTypes): Promise<{
  jobs: JobType[];
  count: number;
  page: number;
  totalPages: number;
}> {
  const userId = await authenticateAndRedirect();
  const safeLimit = Math.min(50, Math.max(1, Math.floor(Number(limit) || 10)));
  const requestedPage = Math.max(1, Math.floor(Number(page) || 1));

  try {
    if (!isDatabaseConfigured()) {
      const filtered = filterAndSortDemoJobs(getDemoJobs(userId), {
        search,
        jobStatus,
        jobMode,
        sort,
      });
      const count = filtered.length;
      const totalPages = Math.ceil(count / safeLimit);
      const effectivePage =
        totalPages > 0 && requestedPage > totalPages ? totalPages : requestedPage;
      const skip = (effectivePage - 1) * safeLimit;
      const jobs = filtered.slice(skip, skip + safeLimit);
      return { jobs, count, page: effectivePage, totalPages };
    }

    const whereClause = buildWhereClause(userId, { search, jobStatus, jobMode });
    const count = await prisma.job.count({ where: whereClause });
    const totalPages = Math.ceil(count / safeLimit);
    const effectivePage =
      totalPages > 0 && requestedPage > totalPages ? totalPages : requestedPage;
    const skip = (effectivePage - 1) * safeLimit;

    const jobs: JobType[] = await prisma.job.findMany({
      where: whereClause,
      skip,
      take: safeLimit,
      orderBy: getOrderBy(sort),
    });

    return { jobs, count, page: effectivePage, totalPages };
  } catch (error) {
    console.error('Błąd podczas pobierania listy aplikacji:', error);
    return { jobs: [], count: 0, page: 1, totalPages: 0 };
  }
}

export async function exportJobsAction({
  search,
  jobStatus,
  jobMode,
  sort = 'newest',
}: Omit<GetAllJobsActionTypes, 'page' | 'limit'>): Promise<JobType[]> {
  const userId = await authenticateAndRedirect();

  try {
    if (!isDatabaseConfigured()) {
      return filterAndSortDemoJobs(getDemoJobs(userId), {
        search,
        jobStatus,
        jobMode,
        sort,
      });
    }

    const whereClause = buildWhereClause(userId, { search, jobStatus, jobMode });
    return await prisma.job.findMany({
      where: whereClause,
      orderBy: getOrderBy(sort),
    });
  } catch (error) {
    console.error('Błąd podczas eksportu aplikacji:', error);
    return [];
  }
}

export async function updateJobAction(
  id: string,
  values: CreateAndEditJobType
): Promise<JobType | null> {
  const userId = await authenticateAndRedirect();

  try {
    const parsed = createAndEditJobSchema.parse(values);
    const job: JobType | null = isDatabaseConfigured()
      ? await prisma.job.update({
          where: {
            id,
            clerkId: userId,
          },
          data: {
            ...parsed,
          },
        })
      : updateDemoJob(id, userId, parsed);

    revalidatePath('/jobs');
    revalidatePath(`/jobs/${id}`);
    revalidatePath('/stats');
    return job;
  } catch (error) {
    console.error('Błąd podczas aktualizacji aplikacji:', error);
    return null;
  }
}

export async function updateJobStatusAction(
  id: string,
  status: JobStatus
): Promise<JobType | null> {
  const userId = await authenticateAndRedirect();

  try {
    if (!Object.values(JobStatus).includes(status)) {
      return null;
    }

    const job: JobType | null = isDatabaseConfigured()
      ? await prisma.job.update({
          where: {
            id,
            clerkId: userId,
          },
          data: {
            status,
          },
        })
      : updateDemoJob(id, userId, { status });

    revalidatePath('/jobs');
    revalidatePath('/stats');
    return job;
  } catch (error) {
    console.error('Błąd podczas szybkiej zmiany statusu:', error);
    return null;
  }
}

export async function getStatsAction(): Promise<StatsSummaryType> {
  const userId = await authenticateAndRedirect();
  const emptyModes: Record<JobMode, number> = {
    [JobMode.FullTime]: 0,
    [JobMode.PartTime]: 0,
    [JobMode.Contract]: 0,
    [JobMode.Internship]: 0,
  };

  try {
    if (!isDatabaseConfigured()) {
      const jobs = getDemoJobs(userId);
      const counts = {
        pending: 0,
        interview: 0,
        offer: 0,
        declined: 0,
      };
      const modes = { ...emptyModes };

      for (const job of jobs) {
        if (job.status in counts) {
          counts[job.status as keyof typeof counts] += 1;
        }
        if (job.mode in modes) {
          modes[job.mode as JobMode] += 1;
        }
      }

      const total = jobs.length;
      const positiveResponses = counts.interview + counts.offer;
      const responseRate = total > 0 ? Math.round((positiveResponses / total) * 100) : 0;

      return {
        total,
        ...counts,
        responseRate,
        modeBreakdown: modes,
      };
    }

    const [statusStats, modeStats] = await Promise.all([
      prisma.job.groupBy({
        by: ['status'],
        _count: { status: true },
        where: { clerkId: userId },
      }),
      prisma.job.groupBy({
        by: ['mode'],
        _count: { mode: true },
        where: { clerkId: userId },
      }),
    ]);

    const statusObject = statusStats.reduce((acc, curr) => {
      acc[curr.status] = curr._count.status;
      return acc;
    }, {} as Record<string, number>);

    const modeBreakdown = modeStats.reduce(
      (acc, curr) => {
        if (curr.mode in acc) {
          acc[curr.mode as JobMode] = curr._count.mode;
        }
        return acc;
      },
      { ...emptyModes }
    );

    const pending = statusObject.pending ?? 0;
    const interview = statusObject.interview ?? 0;
    const offer = statusObject.offer ?? 0;
    const declined = statusObject.declined ?? 0;
    const total = pending + interview + offer + declined;
    const responseRate =
      total > 0 ? Math.round(((interview + offer) / total) * 100) : 0;

    return {
      total,
      pending,
      interview,
      offer,
      declined,
      responseRate,
      modeBreakdown,
    };
  } catch (error) {
    console.error('Błąd podczas pobierania statystyk:', error);
    return {
      total: 0,
      pending: 0,
      interview: 0,
      offer: 0,
      declined: 0,
      responseRate: 0,
      modeBreakdown: emptyModes,
    };
  }
}

export async function getChartsDataAction(): Promise<
  Array<{ date: string; count: number }>
> {
  const userId = await authenticateAndRedirect();
  const startMonth = dayjs().subtract(5, 'month').startOf('month');

  const monthlyBuckets: Array<{ key: string; date: string; count: number }> =
    Array.from({ length: 6 }, (_, index) => {
      const m = startMonth.add(index, 'month');
      const rawLabel = m.format('MMM YY');
      const capitalized = rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1);
      return {
        key: m.format('YYYY-MM'),
        date: capitalized,
        count: 0,
      };
    });

  try {
    const jobs = isDatabaseConfigured()
      ? await prisma.job.findMany({
          where: {
            clerkId: userId,
            createdAt: {
              gte: startMonth.toDate(),
            },
          },
          select: {
            createdAt: true,
          },
          orderBy: {
            createdAt: 'asc',
          },
        })
      : getDemoJobs(userId).filter(
          (job) => new Date(job.createdAt).getTime() >= startMonth.valueOf()
        );

    const bucketMap = new Map(monthlyBuckets.map((b) => [b.key, b]));
    for (const job of jobs) {
      const key = dayjs(job.createdAt).format('YYYY-MM');
      const bucket = bucketMap.get(key);
      if (bucket) {
        bucket.count += 1;
      }
    }

    return monthlyBuckets.map(({ date, count }) => ({ date, count }));
  } catch (error) {
    console.error('Błąd podczas pobierania danych wykresu:', error);
    return monthlyBuckets.map(({ date, count }) => ({ date, count }));
  }
}

export async function deleteJobAction(id: string): Promise<JobType | null> {
  const userId = await authenticateAndRedirect();

  try {
    const job: JobType | null = isDatabaseConfigured()
      ? await prisma.job.delete({
          where: {
            id,
            clerkId: userId,
          },
        })
      : deleteDemoJob(id);

    revalidatePath('/jobs');
    revalidatePath('/stats');
    return job;
  } catch (error) {
    console.error('Błąd podczas usuwania aplikacji:', error);
    return null;
  }
}

export async function getSingleJobAction(id: string): Promise<JobType | null> {
  let job: JobType | null = null;
  const userId = await authenticateAndRedirect();

  try {
    job = isDatabaseConfigured()
      ? await prisma.job.findFirst({
          where: {
            id,
            clerkId: userId,
          },
        })
      : getSingleDemoJob(id, userId);
  } catch (error) {
    console.error('Błąd podczas pobierania szczegółów aplikacji:', error);
    job = null;
  }

  if (!job) {
    redirect('/jobs');
  }
  return job;
}
