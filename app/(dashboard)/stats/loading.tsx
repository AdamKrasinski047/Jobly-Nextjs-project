import { StatsLoadingCard } from '@/components/StatsCard';
import { Skeleton } from '@/components/ui/skeleton';

function LoadingStats() {
  return (
    <div className='space-y-6'>
      <div className='space-y-2'>
        <Skeleton className='h-8 w-56' />
        <Skeleton className='h-4 w-96 max-w-full' />
      </div>
      <div className='grid sm:grid-cols-2 xl:grid-cols-4 gap-4'>
        <StatsLoadingCard />
        <StatsLoadingCard />
        <StatsLoadingCard />
        <StatsLoadingCard />
      </div>
      <Skeleton className='h-[360px] w-full rounded-2xl' />
    </div>
  );
}

export default LoadingStats;