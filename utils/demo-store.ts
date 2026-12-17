import mockData from '@/prisma/mock-data.json';
import { CreateAndEditJobType, JobType } from './types';

type RawMockJob = {
  position: string;
  company: string;
  location: string;
  status: string;
  mode: string;
};

const globalForDemo = globalThis as unknown as {
  demoJobsStore: JobType[] | undefined;
};

function createInitialDemoJobs(): JobType[] {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  return (mockData as RawMockJob[]).map((item, index) => {
    const daysAgo = index * 5 + (index % 4);
    const timestamp = new Date(now - daysAgo * dayMs);
    return {
      id: `demo-job-${index + 1}`,
      clerkId: 'demo-user',
      position: item.position,
      company: item.company,
      location: item.location,
      status: index === 0 || index === 20 ? 'offer' : item.status,
      mode: index === 5 || index === 11 ? 'contract' : item.mode,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
  });
}

function getStore(): JobType[] {
  if (!globalForDemo.demoJobsStore) {
    globalForDemo.demoJobsStore = createInitialDemoJobs();
  }
  return globalForDemo.demoJobsStore;
}

export function getDemoJobs(clerkId: string): JobType[] {
  return getStore().map((job) => ({ ...job, clerkId }));
}

export function createDemoJob(
  clerkId: string,
  values: CreateAndEditJobType
): JobType {
  const store = getStore();
  const now = new Date();
  const created: JobType = {
    id: `demo-job-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    clerkId,
    createdAt: now,
    updatedAt: now,
    ...values,
  };
  store.unshift(created);
  return created;
}

export function updateDemoJob(
  id: string,
  clerkId: string,
  values: Partial<CreateAndEditJobType>
): JobType | null {
  const store = getStore();
  const index = store.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const updated: JobType = {
    ...store[index],
    ...values,
    clerkId,
    updatedAt: new Date(),
  };
  store[index] = updated;
  return updated;
}

export function deleteDemoJob(id: string): JobType | null {
  const store = getStore();
  const index = store.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const [removed] = store.splice(index, 1);
  return removed;
}

export function getSingleDemoJob(id: string, clerkId: string): JobType | null {
  const found = getStore().find((item) => item.id === id);
  return found ? { ...found, clerkId } : null;
}
