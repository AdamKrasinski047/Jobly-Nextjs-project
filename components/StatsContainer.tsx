'use client';

import { useQuery } from '@tanstack/react-query';
import { getStatsAction } from '@/utils/actions';
import StatsCard from './StatsCard';
import {
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { JOB_MODE_LABELS, JobMode } from '@/utils/types';

function pluralizePl(
  count: number,
  singular: string,
  few: string,
  many: string
): string {
  if (count === 1) return `${count} ${singular}`;
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} ${few}`;
  }
  return `${count} ${many}`;
}

function StatsContainer() {
  const { data } = useQuery({
    queryKey: ['stats'],
    queryFn: () => getStatsAction(),
  });

  const total = data?.total ?? 0;
  const pending = data?.pending ?? 0;
  const interview = data?.interview ?? 0;
  const offer = data?.offer ?? 0;
  const declined = data?.declined ?? 0;
  const responseRate = data?.responseRate ?? 0;

  const statusRows = [
    {
      label: 'Oczekujące',
      count: pending,
      barClass: 'bg-amber-500',
    },
    {
      label: 'Rozmowy kwalifikacyjne',
      count: interview,
      barClass: 'bg-sky-500',
    },
    {
      label: 'Otrzymane oferty',
      count: offer,
      barClass: 'bg-emerald-500',
    },
    {
      label: 'Odrzucone',
      count: declined,
      barClass: 'bg-rose-500',
    },
  ];

  return (
    <div className='space-y-6'>
      <div className='grid sm:grid-cols-2 xl:grid-cols-4 gap-4'>
        <StatsCard
          title='Wszystkie aplikacje'
          value={total}
          subtitle={`${pluralizePl(declined, 'odmowa', 'odmowy', 'odmów')} w historii`}
          icon={<BriefcaseBusiness className='size-5' />}
          toneClassName='bg-primary/10 text-primary'
        />
        <StatsCard
          title='Oczekujące'
          value={pending}
          subtitle='Wysłane CV bez odpowiedzi'
          icon={<Clock className='size-5' />}
          toneClassName='bg-amber-500/12 text-amber-600 dark:text-amber-400'
        />
        <StatsCard
          title='Rozmowy i oferty'
          value={interview + offer}
          subtitle={`${pluralizePl(interview, 'rozmowa', 'rozmowy', 'rozmów')} · ${pluralizePl(offer, 'oferta', 'oferty', 'ofert')}`}
          icon={<CheckCircle2 className='size-5' />}
          toneClassName='bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
        />
        <StatsCard
          title='Skuteczność CV'
          value={`${responseRate}%`}
          subtitle='Odsetek zaproszeń na rozmowę'
          icon={<TrendingUp className='size-5' />}
          toneClassName='bg-sky-500/12 text-sky-600 dark:text-sky-400'
        />
      </div>

      <div className='grid lg:grid-cols-2 gap-5'>
        <section className='rounded-2xl border border-border bg-card p-6 shadow-xs'>
          <h2 className='text-base font-semibold tracking-tight'>
            Rozkład etapów rekrutacji
          </h2>
          <p className='text-xs text-muted-foreground mt-0.5 mb-5'>
            Udział poszczególnych statusów we wszystkich zgłoszeniach
          </p>
          <div className='space-y-3.5'>
            {statusRows.map((row) => {
              const pct = total > 0 ? Math.round((row.count / total) * 100) : 0;
              return (
                <div key={row.label} className='space-y-1.5'>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='font-medium text-foreground'>
                      {row.label}
                    </span>
                    <span className='text-muted-foreground'>
                      {row.count} ({pct}%)
                    </span>
                  </div>
                  <div className='h-2 w-full rounded-full bg-muted overflow-hidden'>
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${row.barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className='rounded-2xl border border-border bg-card p-6 shadow-xs'>
          <h2 className='text-base font-semibold tracking-tight'>
            Tryb współpracy
          </h2>
          <p className='text-xs text-muted-foreground mt-0.5 mb-5'>
            Podział wysłanych aplikacji według formy zatrudnienia
          </p>
          <div className='space-y-3.5'>
            {Object.values(JobMode).map((mode) => {
              const count = data?.modeBreakdown?.[mode] ?? 0;
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              return (
                <div key={mode} className='space-y-1.5'>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='font-medium text-foreground'>
                      {JOB_MODE_LABELS[mode]}
                    </span>
                    <span className='text-muted-foreground'>
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className='h-2 w-full rounded-full bg-muted overflow-hidden'>
                    <div
                      className='h-full rounded-full bg-primary transition-all duration-500'
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

export default StatsContainer;