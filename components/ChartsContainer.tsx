'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { getChartsDataAction } from '@/utils/actions';
import { Skeleton } from './ui/skeleton';

function ChartsContainer() {
  const { data, isPending } = useQuery({
    queryKey: ['charts'],
    queryFn: () => getChartsDataAction(),
  });

  if (isPending) {
    return (
      <section className='mt-6 rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4'>
        <Skeleton className='h-6 w-56' />
        <Skeleton className='h-[300px] w-full rounded-xl' />
      </section>
    );
  }

  const chartData = data || [];
  const totalLastSixMonths = chartData.reduce((sum, item) => sum + item.count, 0);

  return (
    <section className='mt-6 rounded-2xl border border-border bg-card p-6 shadow-xs'>
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6'>
        <div>
          <h2 className='text-lg font-semibold tracking-tight'>
            Dynamika aplikacji (ostatnie 6 miesięcy)
          </h2>
          <p className='text-xs text-muted-foreground mt-0.5'>
            Łącznie wysłano {totalLastSixMonths} zgłoszeń w analizowanym okresie
          </p>
        </div>
      </div>

      <div className='h-[300px] w-full'>
        <ResponsiveContainer width='100%' height='100%'>
          <BarChart
            data={chartData}
            margin={{ top: 12, right: 12, left: -16, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray='3 3'
              vertical={false}
              stroke='var(--border)'
            />
            <XAxis
              dataKey='date'
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
            />
            <YAxis
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: 'var(--muted)', opacity: 0.45 }}
              contentStyle={{
                backgroundColor: 'var(--popover)',
                borderColor: 'var(--border)',
                borderRadius: '0.75rem',
                color: 'var(--popover-foreground)',
                fontSize: '0.8125rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              }}
              formatter={(value) => [`${value} aplikacji`, 'Wysłano']}
            />
            <Bar
              dataKey='count'
              name='Aplikacje'
              fill='var(--primary)'
              radius={[8, 8, 0, 0]}
              maxBarSize={56}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default ChartsContainer;