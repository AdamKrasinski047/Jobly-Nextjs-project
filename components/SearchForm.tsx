'use client';

import { useEffect, useState, useTransition } from 'react';
import { Input } from './ui/input';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Button } from './ui/button';
import { RotateCcw, Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  JOB_MODE_LABELS,
  JOB_SORT_LABELS,
  JOB_STATUS_LABELS,
  JobMode,
  JobSortOption,
  JobStatus,
} from '@/utils/types';

function SearchContainer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const urlSearch = searchParams.get('search') || '';
  const urlStatus = searchParams.get('jobStatus') || 'all';
  const urlMode = searchParams.get('jobMode') || 'all';
  const urlSort = (searchParams.get('sort') as JobSortOption) || 'newest';

  const [searchValue, setSearchValue] = useState(urlSearch);
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch);

  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch);
    setSearchValue(urlSearch);
  }

  const pushFilters = (next: {
    search?: string;
    jobStatus?: string;
    jobMode?: string;
    sort?: string;
  }) => {
    const params = new URLSearchParams();
    const s = (next.search ?? searchValue).trim();
    const st = next.jobStatus ?? urlStatus;
    const md = next.jobMode ?? urlMode;
    const so = next.sort ?? urlSort;

    if (s) params.set('search', s);
    if (st && st !== 'all') params.set('jobStatus', st);
    if (md && md !== 'all') params.set('jobMode', md);
    if (so && so !== 'newest') params.set('sort', so);

    const query = params.toString();
    startTransition(() => {
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  };

  useEffect(() => {
    if (searchValue === urlSearch) return;
    const timer = window.setTimeout(() => {
      pushFilters({ search: searchValue });
    }, 320);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue]);

  const hasActiveFilters =
    Boolean(urlSearch) ||
    urlStatus !== 'all' ||
    urlMode !== 'all' ||
    urlSort !== 'newest';

  const handleReset = () => {
    setSearchValue('');
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
  };

  return (
    <form
      id='jobs-filter-form'
      onSubmit={(e) => {
        e.preventDefault();
        pushFilters({ search: searchValue });
      }}
      className='mb-8 rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-xs space-y-3'
    >
      <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.15fr]'>
        <div className='relative sm:col-span-2 lg:col-span-1'>
          <Search className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
          <Input
            id='search-jobs-input'
            type='search'
            placeholder='Szukaj stanowiska, firmy lub miasta...'
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className='h-10 pl-9 bg-background'
          />
        </div>

        <div>
          <Select
            value={urlStatus}
            onValueChange={(val) => {
              if (val) pushFilters({ jobStatus: val });
            }}
          >
            <SelectTrigger
              id='filter-status-select'
              className='h-10 w-full bg-background'
            >
              <SelectValue>
                {(val: string | null) =>
                  !val || val === 'all'
                    ? 'Wszystkie statusy'
                    : JOB_STATUS_LABELS[val as JobStatus] ?? val
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value='all'>Wszystkie statusy</SelectItem>
              {Object.values(JobStatus).map((status) => (
                <SelectItem key={status} value={status}>
                  {JOB_STATUS_LABELS[status]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Select
            value={urlMode}
            onValueChange={(val) => {
              if (val) pushFilters({ jobMode: val });
            }}
          >
            <SelectTrigger
              id='filter-mode-select'
              className='h-10 w-full bg-background'
            >
              <SelectValue>
                {(val: string | null) =>
                  !val || val === 'all'
                    ? 'Wszystkie tryby'
                    : JOB_MODE_LABELS[val as JobMode] ?? val
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value='all'>Wszystkie tryby</SelectItem>
              {Object.values(JobMode).map((mode) => (
                <SelectItem key={mode} value={mode}>
                  {JOB_MODE_LABELS[mode]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='flex items-center gap-2'>
          <Select
            value={urlSort}
            onValueChange={(val) => {
              if (val) pushFilters({ sort: val });
            }}
          >
            <SelectTrigger
              id='filter-sort-select'
              className='h-10 w-full bg-background'
            >
              <SelectValue>
                {(val: string | null) =>
                  val
                    ? JOB_SORT_LABELS[val as JobSortOption] ?? val
                    : JOB_SORT_LABELS.newest
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {(Object.keys(JOB_SORT_LABELS) as JobSortOption[]).map((sortKey) => (
                <SelectItem key={sortKey} value={sortKey}>
                  {JOB_SORT_LABELS[sortKey]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasActiveFilters && (
            <Button
              id='reset-filters-btn'
              type='button'
              variant='outline'
              size='icon'
              disabled={isPending}
              onClick={handleReset}
              title='Wyczyść wszystkie filtry'
              className='size-10 shrink-0'
            >
              <RotateCcw className='size-4' />
              <span className='sr-only'>Wyczyść filtry</span>
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}

export default SearchContainer;