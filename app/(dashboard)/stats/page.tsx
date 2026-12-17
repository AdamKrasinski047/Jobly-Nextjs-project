import type { Metadata } from 'next';
import ChartsContainer from '@/components/ChartsContainer';
import StatsContainer from '@/components/StatsContainer';
import { getChartsDataAction, getStatsAction } from '@/utils/actions';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';

export const metadata: Metadata = {
  title: 'Statystyki',
};

export const dynamic = 'force-dynamic';

async function StatsPage() {
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ['stats'],
      queryFn: () => getStatsAction(),
    }),
    queryClient.prefetchQuery({
      queryKey: ['charts'],
      queryFn: () => getChartsDataAction(),
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className='mb-6'>
        <h1 className='text-2xl sm:text-3xl font-bold tracking-tight'>
          Statystyki rekrutacji
        </h1>
        <p className='text-sm text-muted-foreground mt-1'>
          Analizuj skuteczność wysłanych CV, konwersję na rozmowy oraz aktywność w ostatnich miesiącach.
        </p>
      </div>
      <StatsContainer />
      <ChartsContainer />
    </HydrationBoundary>
  );
}

export default StatsPage;