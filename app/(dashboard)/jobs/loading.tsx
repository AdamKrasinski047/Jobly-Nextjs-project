import { Skeleton } from '@/components/ui/skeleton';

function LoadingJobs() {
  return (
    <div className='space-y-6'>
      <div className='space-y-2'>
        <Skeleton className='h-8 w-52' />
        <Skeleton className='h-4 w-96 max-w-full' />
      </div>

      <div className='rounded-2xl border border-border bg-card p-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
        <Skeleton className='h-10 w-full' />
        <Skeleton className='h-10 w-full' />
        <Skeleton className='h-10 w-full' />
        <Skeleton className='h-10 w-full' />
      </div>

      <div className='grid md:grid-cols-2 gap-5'>
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className='rounded-2xl border border-border bg-card p-6 space-y-4'
          >
            <div className='flex items-center justify-between gap-4'>
              <div className='flex items-center gap-3'>
                <Skeleton className='size-11 rounded-xl' />
                <div className='space-y-2'>
                  <Skeleton className='h-5 w-40' />
                  <Skeleton className='h-4 w-28' />
                </div>
              </div>
              <Skeleton className='h-7 w-24 rounded-full' />
            </div>
            <div className='grid grid-cols-3 gap-3'>
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-full' />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LoadingJobs;