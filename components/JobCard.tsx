import { JobType, getJobModeLabel } from '@/utils/types';
import { MapPin, Briefcase, CalendarDays, Pencil } from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { buttonVariants } from './ui/button';
import JobInfo from './JobInfo';
import DeleteJobBtn from './DeleteJobBtn';
import StatusBadgeSelect from './StatusBadgeSelect';
import { cn } from '@/lib/utils';

function JobCard({ job }: { job: JobType }) {
  const date = new Date(job.createdAt).toLocaleDateString('pl-PL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const companyInitial = job.company.trim().charAt(0).toUpperCase() || 'F';

  return (
    <Card className='bg-card border border-border ring-0 shadow-xs hover:shadow-md hover:border-primary/25 transition-all duration-200'>
      <CardHeader className='px-6 pt-6 pb-3 flex flex-row items-start justify-between gap-4'>
        <div className='flex items-start gap-3.5 min-w-0'>
          <div
            aria-hidden='true'
            className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-base'
          >
            {companyInitial}
          </div>
          <div className='min-w-0'>
            <CardTitle className='text-lg font-semibold tracking-tight truncate'>
              {job.position}
            </CardTitle>
            <CardDescription className='text-sm font-medium text-muted-foreground truncate mt-0.5'>
              {job.company}
            </CardDescription>
          </div>
        </div>

        <div className='shrink-0'>
          <StatusBadgeSelect jobId={job.id} status={job.status} />
        </div>
      </CardHeader>

      <CardContent className='px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-3'>
        <JobInfo icon={<Briefcase />} text={getJobModeLabel(job.mode)} />
        <JobInfo icon={<MapPin />} text={job.location} />
        <JobInfo icon={<CalendarDays />} text={date} />
      </CardContent>

      <CardFooter className='px-6 py-3.5 bg-muted/35 border-t border-border flex items-center justify-between gap-3'>
        <Link
          id={`edit-job-${job.id}`}
          href={`/jobs/${job.id}`}
          className={cn(
            buttonVariants({ variant: 'outline', size: 'sm' }),
            'h-8 px-3.5 gap-1.5 font-medium'
          )}
        >
          <Pencil className='size-3.5' />
          Edytuj
        </Link>
        <DeleteJobBtn id={job.id} />
      </CardFooter>
    </Card>
  );
}

export default JobCard;