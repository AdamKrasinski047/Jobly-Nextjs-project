import * as z from 'zod';

export type JobType = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  clerkId: string;
  position: string;
  company: string;
  location: string;
  status: string;
  mode: string;
};

export enum JobStatus {
  Pending = 'pending',
  Interview = 'interview',
  Offer = 'offer',
  Declined = 'declined',
}

export enum JobMode {
  FullTime = 'full-time',
  PartTime = 'part-time',
  Contract = 'contract',
  Internship = 'internship',
}

export type JobSortOption = 'newest' | 'oldest' | 'position-asc' | 'company-asc';

export const JOB_STATUS_LABELS: Record<JobStatus, string> = {
  [JobStatus.Pending]: 'Oczekujące',
  [JobStatus.Interview]: 'Rozmowa',
  [JobStatus.Offer]: 'Oferta',
  [JobStatus.Declined]: 'Odrzucona',
};

export const JOB_MODE_LABELS: Record<JobMode, string> = {
  [JobMode.FullTime]: 'Pełny etat',
  [JobMode.PartTime]: 'Część etatu',
  [JobMode.Contract]: 'B2B / Kontrakt',
  [JobMode.Internship]: 'Staż / Praktyki',
};

export const JOB_SORT_LABELS: Record<JobSortOption, string> = {
  newest: 'Najnowsze',
  oldest: 'Najstarsze',
  'position-asc': 'Stanowisko (A–Z)',
  'company-asc': 'Firma (A–Z)',
};

export function getJobStatusLabel(status: string): string {
  return JOB_STATUS_LABELS[status as JobStatus] ?? status;
}

export function getJobModeLabel(mode: string): string {
  return JOB_MODE_LABELS[mode as JobMode] ?? mode;
}

export type StatsSummaryType = {
  total: number;
  pending: number;
  interview: number;
  offer: number;
  declined: number;
  responseRate: number;
  modeBreakdown: Record<JobMode, number>;
};

export const createAndEditJobSchema = z.object({
  position: z
    .string()
    .trim()
    .min(2, { message: 'Stanowisko musi mieć co najmniej 2 znaki.' })
    .max(120, { message: 'Stanowisko nie może przekraczać 120 znaków.' }),
  company: z
    .string()
    .trim()
    .min(2, { message: 'Nazwa firmy musi mieć co najmniej 2 znaki.' })
    .max(120, { message: 'Nazwa firmy nie może przekraczać 120 znaków.' }),
  location: z
    .string()
    .trim()
    .min(2, { message: 'Lokalizacja musi mieć co najmniej 2 znaki.' })
    .max(120, { message: 'Lokalizacja nie może przekraczać 120 znaków.' }),
  status: z.nativeEnum(JobStatus),
  mode: z.nativeEnum(JobMode),
});

export type CreateAndEditJobType = z.infer<typeof createAndEditJobSchema>;