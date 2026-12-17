'use client';

import { useState } from 'react';
import JobCard from './JobCard';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { exportJobsAction, getAllJobsAction } from '@/utils/actions';
import { useQuery } from '@tanstack/react-query';
import ButtonContainer from './ButtonContainer';
import {
  JobSortOption,
  getJobModeLabel,
  getJobStatusLabel,
} from '@/utils/types';
import { Button, buttonVariants } from './ui/button';
import { Skeleton } from './ui/skeleton';
import {
  BriefcaseBusiness,
  Download,
  LayoutGrid,
  List,
  Loader2,
  Pencil,
  Plus,
  RotateCcw,
} from 'lucide-react';
import Link from 'next/link';
import StatusBadgeSelect from './StatusBadgeSelect';
import DeleteJobBtn from './DeleteJobBtn';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

function formatPolishJobsCount(count: number): string {
  if (count === 1) return '1 aplikacja';
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} aplikacje`;
  }
  return `${count} aplikacji`;
}

function escapeCsvCell(value: string): string {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}

function JobsList() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const search = searchParams.get('search') || '';
  const jobStatus = searchParams.get('jobStatus') || 'all';
  const jobMode = searchParams.get('jobMode') || 'all';
  const sort = (searchParams.get('sort') as JobSortOption) || 'newest';
  const pageNumber = Math.max(1, Number(searchParams.get('page')) || 1);

  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [isExporting, setIsExporting] = useState(false);

  const { data, isPending } = useQuery({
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

  const jobs = data?.jobs || [];
  const count = data?.count || 0;
  const page = data?.page || 1;
  const totalPages = data?.totalPages || 0;

  const hasFilters =
    Boolean(search) || jobStatus !== 'all' || jobMode !== 'all';

  const handleExportCsv = async () => {
    try {
      setIsExporting(true);
      const rows = await exportJobsAction({
        search,
        jobStatus,
        jobMode,
        sort,
      });

      if (!rows.length) {
        toast.info('Brak aplikacji do wyeksportowania.');
        return;
      }

      const header = [
        'Stanowisko',
        'Firma',
        'Lokalizacja',
        'Tryb współpracy',
        'Status',
        'Data dodania',
      ].join(';');

      const lines = rows.map((job) =>
        [
          escapeCsvCell(job.position),
          escapeCsvCell(job.company),
          escapeCsvCell(job.location),
          escapeCsvCell(getJobModeLabel(job.mode)),
          escapeCsvCell(getJobStatusLabel(job.status)),
          escapeCsvCell(
            new Date(job.createdAt).toLocaleDateString('pl-PL', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
            })
          ),
        ].join(';')
      );

      const csvContent = `\uFEFF${[header, ...lines].join('\r\n')}`;
      const blob = new Blob([csvContent], {
        type: 'text/csv;charset=utf-8;',
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `jobly-aplikacje-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);

      toast.success(`Wyeksportowano ${formatPolishJobsCount(rows.length)} do pliku CSV.`);
    } catch {
      toast.error('Nie udało się wygenerować pliku CSV.');
    } finally {
      setIsExporting(false);
    }
  };

  if (isPending) {
    return (
      <div className='space-y-6'>
        <div className='flex items-center justify-between'>
          <Skeleton className='h-7 w-44' />
          <Skeleton className='h-9 w-48' />
        </div>
        <div className='grid md:grid-cols-2 gap-5'>
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className='rounded-2xl border border-border bg-card p-6 space-y-4'
            >
              <div className='flex items-center justify-between gap-4'>
                <div className='flex items-center gap-3'>
                  <Skeleton className='size-11 rounded-xl' />
                  <div className='space-y-2'>
                    <Skeleton className='h-5 w-44' />
                    <Skeleton className='h-4 w-28' />
                  </div>
                </div>
                <Skeleton className='h-7 w-24 rounded-full' />
              </div>
              <div className='grid grid-cols-3 gap-3 pt-2'>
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

  if (jobs.length < 1) {
    return (
      <div className='rounded-2xl border border-dashed border-border bg-card/70 px-6 py-16 text-center max-w-xl mx-auto'>
        <div className='mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4'>
          <BriefcaseBusiness className='size-6' />
        </div>
        <h2 className='text-lg font-semibold tracking-tight'>
          {hasFilters
            ? 'Brak aplikacji spełniających wybrane kryteria'
            : 'Nie masz jeszcze zapisanych aplikacji'}
        </h2>
        <p className='text-sm text-muted-foreground mt-1.5 max-w-md mx-auto'>
          {hasFilters
            ? 'Spróbuj zmienić frazę wyszukiwania lub wyczyść aktywne filtry, aby zobaczyć wszystkie zgłoszenia.'
            : 'Dodaj swoje pierwsze wysłane CV, aby śledzić rozmowy kwalifikacyjne i budować statystyki.'}
        </p>
        <div className='mt-6 flex items-center justify-center gap-3'>
          {hasFilters ? (
            <Button
              id='empty-state-reset-btn'
              variant='outline'
              onClick={() => router.push(pathname)}
              className='h-10 px-5 gap-2'
            >
              <RotateCcw className='size-4' />
              Wyczyść filtry
            </Button>
          ) : (
            <Link
              id='empty-state-add-btn'
              href='/add-job'
              className={cn(
                buttonVariants({ variant: 'default' }),
                'h-10 px-5 gap-2'
              )}
            >
              <Plus className='size-4' />
              Dodaj pierwszą aplikację
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
        <p className='text-sm text-muted-foreground'>
          Znaleziono{' '}
          <span className='font-semibold text-foreground'>
            {formatPolishJobsCount(count)}
          </span>
          {totalPages > 1 && (
            <span>
              {' '}
              · strona {page} z {totalPages}
            </span>
          )}
        </p>

        <div className='flex flex-wrap items-center gap-2'>
          <Button
            id='export-csv-btn'
            type='button'
            variant='outline'
            size='sm'
            disabled={isExporting}
            onClick={handleExportCsv}
            className='h-9 px-3.5 gap-1.5'
          >
            {isExporting ? (
              <Loader2 className='size-3.5 animate-spin' />
            ) : (
              <Download className='size-3.5' />
            )}
            <span>Eksportuj CSV</span>
          </Button>

          <div
            className='inline-flex items-center rounded-lg border border-border bg-card p-0.5'
            role='group'
            aria-label='Przełącz widok listy'
          >
            <button
              id='view-mode-grid'
              type='button'
              onClick={() => setViewMode('grid')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
                viewMode === 'grid'
                  ? 'bg-primary text-primary-foreground shadow-2xs'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <LayoutGrid className='size-3.5' />
              Karty
            </button>
            <button
              id='view-mode-table'
              type='button'
              onClick={() => setViewMode('table')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
                viewMode === 'table'
                  ? 'bg-primary text-primary-foreground shadow-2xs'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <List className='size-3.5' />
              Tabela
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className='grid md:grid-cols-2 gap-5'>
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className='rounded-2xl border border-border bg-card shadow-xs overflow-hidden'>
          <div className='overflow-x-auto'>
            <table className='w-full text-sm text-left'>
              <thead className='border-b border-border bg-muted/40 text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
                <tr>
                  <th className='px-5 py-3.5'>Stanowisko i firma</th>
                  <th className='px-4 py-3.5'>Lokalizacja</th>
                  <th className='px-4 py-3.5'>Tryb</th>
                  <th className='px-4 py-3.5'>Data</th>
                  <th className='px-4 py-3.5'>Status</th>
                  <th className='px-5 py-3.5 text-right'>Akcje</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-border'>
                {jobs.map((job) => {
                  const date = new Date(job.createdAt).toLocaleDateString(
                    'pl-PL',
                    {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    }
                  );
                  return (
                    <tr
                      key={job.id}
                      className='hover:bg-muted/30 transition-colors'
                    >
                      <td className='px-5 py-3.5'>
                        <div className='font-semibold text-foreground'>
                          {job.position}
                        </div>
                        <div className='text-xs text-muted-foreground'>
                          {job.company}
                        </div>
                      </td>
                      <td className='px-4 py-3.5 text-muted-foreground whitespace-nowrap'>
                        {job.location}
                      </td>
                      <td className='px-4 py-3.5 text-muted-foreground whitespace-nowrap'>
                        {getJobModeLabel(job.mode)}
                      </td>
                      <td className='px-4 py-3.5 text-muted-foreground whitespace-nowrap'>
                        {date}
                      </td>
                      <td className='px-4 py-3.5 whitespace-nowrap'>
                        <StatusBadgeSelect
                          jobId={job.id}
                          status={job.status}
                        />
                      </td>
                      <td className='px-5 py-3.5 whitespace-nowrap text-right'>
                        <div className='inline-flex items-center justify-end gap-2'>
                          <Link
                            href={`/jobs/${job.id}`}
                            className={cn(
                              buttonVariants({ variant: 'outline', size: 'sm' }),
                              'size-8 p-0'
                            )}
                            title='Edytuj aplikację'
                          >
                            <Pencil className='size-3.5' />
                            <span className='sr-only'>Edytuj</span>
                          </Link>
                          <DeleteJobBtn id={job.id} compact />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {totalPages > 1 && (
        <div className='flex justify-end pt-2'>
          <ButtonContainer currentPage={page} totalPages={totalPages} />
        </div>
      )}
    </div>
  );
}

export default JobsList;