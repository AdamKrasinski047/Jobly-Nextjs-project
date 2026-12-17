import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from './ui/skeleton';
import { cn } from '@/lib/utils';

type StatsCardsProps = {
  title: string;
  value: number | string;
  subtitle?: string;
  icon?: React.ReactNode;
  toneClassName?: string;
};

function StatsCard({
  title,
  value,
  subtitle,
  icon,
  toneClassName = 'bg-primary/10 text-primary',
}: StatsCardsProps) {
  return (
    <Card className='bg-card border border-border ring-0 shadow-xs'>
      <CardContent className='p-5 flex items-start justify-between gap-4'>
        <div className='space-y-1 min-w-0'>
          <p className='text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
            {title}
          </p>
          <p className='text-3xl font-extrabold tracking-tight text-foreground'>
            {value}
          </p>
          {subtitle && (
            <p className='text-xs text-muted-foreground pt-0.5'>{subtitle}</p>
          )}
        </div>
        {icon && (
          <div
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-xl',
              toneClassName
            )}
          >
            {icon}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function StatsLoadingCard() {
  return (
    <Card className='bg-card border border-border ring-0 shadow-xs'>
      <CardContent className='p-5 flex items-start justify-between gap-4'>
        <div className='space-y-2.5 flex-1'>
          <Skeleton className='h-3.5 w-28' />
          <Skeleton className='h-8 w-16' />
          <Skeleton className='h-3 w-36' />
        </div>
        <Skeleton className='size-10 rounded-xl shrink-0' />
      </CardContent>
    </Card>
  );
}

export default StatsCard;