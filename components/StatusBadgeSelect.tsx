'use client';

import { Check, ChevronDown, Loader2 } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { JOB_STATUS_LABELS, JobStatus, getJobStatusLabel } from '@/utils/types';
import { updateJobStatusAction } from '@/utils/actions';
import { cn } from '@/lib/utils';

export function getStatusBadgeClasses(status: string): string {
  switch (status) {
    case JobStatus.Offer:
      return 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/25 hover:bg-emerald-500/20';
    case JobStatus.Interview:
      return 'bg-sky-500/12 text-sky-700 dark:text-sky-300 ring-1 ring-sky-500/25 hover:bg-sky-500/20';
    case JobStatus.Declined:
      return 'bg-rose-500/12 text-rose-700 dark:text-rose-300 ring-1 ring-rose-500/25 hover:bg-rose-500/20';
    case JobStatus.Pending:
    default:
      return 'bg-amber-500/12 text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/25 hover:bg-amber-500/20';
  }
}

export function getStatusDotClasses(status: string): string {
  switch (status) {
    case JobStatus.Offer:
      return 'bg-emerald-500';
    case JobStatus.Interview:
      return 'bg-sky-500';
    case JobStatus.Declined:
      return 'bg-rose-500';
    case JobStatus.Pending:
    default:
      return 'bg-amber-500';
  }
}

type StatusBadgeSelectProps = {
  jobId: string;
  status: string;
};

export default function StatusBadgeSelect({
  jobId,
  status,
}: StatusBadgeSelectProps) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (nextStatus: JobStatus) =>
      updateJobStatusAction(jobId, nextStatus),
    onSuccess: (updated) => {
      if (!updated) {
        toast.error('Nie udało się zmienić statusu.');
        return;
      }
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      queryClient.invalidateQueries({ queryKey: ['job', jobId] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['charts'] });
      toast.success(
        `Zmieniono status na: ${getJobStatusLabel(updated.status)}`
      );
    },
    onError: () => {
      toast.error('Wystąpił błąd podczas zmiany statusu.');
    },
  });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        id={`status-trigger-${jobId}`}
        disabled={isPending}
        title='Kliknij, aby szybko zmienić status aplikacji'
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60',
          getStatusBadgeClasses(status)
        )}
      >
        {isPending ? (
          <Loader2 className='size-3 animate-spin' />
        ) : (
          <span
            className={cn('size-1.5 rounded-full', getStatusDotClasses(status))}
          />
        )}
        <span>{getJobStatusLabel(status)}</span>
        <ChevronDown className='size-3 opacity-75' />
      </DropdownMenuTrigger>

      <DropdownMenuContent align='end' className='w-44 p-1.5'>
        {Object.values(JobStatus).map((option) => {
          const isCurrent = option === status;
          return (
            <DropdownMenuItem
              key={option}
              disabled={isCurrent || isPending}
              onClick={() => mutate(option)}
              className='flex items-center justify-between gap-2 px-2.5 py-1.5 cursor-pointer'
            >
              <span className='flex items-center gap-2'>
                <span
                  className={cn(
                    'size-2 rounded-full',
                    getStatusDotClasses(option)
                  )}
                />
                <span>{JOB_STATUS_LABELS[option]}</span>
              </span>
              {isCurrent && <Check className='size-3.5 text-primary' />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
