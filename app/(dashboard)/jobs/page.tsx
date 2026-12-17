import type { Metadata } from 'next';
import JobsList from '@/components/JobsList';
import SearchForm from '@/components/SearchForm';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { getAllJobsAction } from '@/utils/actions';
import { JobSortOption } from '@/utils/types';

export const metadata: Metadata = {
  title: 'Aplikacje',
};

type JobsPageProps = {
  searchParams: Promise<{
    search?: string;
    jobStatus?: string;
    jobMode?: string;
    sort?: string;
    page?: string;
  }>;
};

async function AllJobsPage({ searchParams }: JobsPageProps) {
  const resolved = await searchParams;
  const search = resolved.search || '';
  const jobStatus = resolved.jobStatus || 'all';
  const jobMode = resolved.jobMode || 'all';
  const sort = (resolved.sort as JobSortOption) || 'newest';
  const pageNumber = Math.max(1, Number(resolved.page) || 1);

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['jobs', search, jobStatus, jobMode, sort, pageNumber],
    queryFn: () =>
      getAllJobsAction({
        search,
        jobStatus,
        jobMode,
        sort,
        page: pageNumber,
      }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className='mb-6'>
        <h1 className='text-2xl sm:text-3xl font-bold tracking-tight'>
          Twoje aplikacje
        </h1>
        <p className='text-sm text-muted-foreground mt-1'>
          Przeglądaj wysłane CV, filtruj oferty i aktualizuj etapy rozmów kwalifikacyjnych.
        </p>
      </div>
      <SearchForm />
      <JobsList />
    </HydrationBoundary>
  );
}

export default AllJobsPage;