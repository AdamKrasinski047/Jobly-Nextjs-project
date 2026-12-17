import Link from 'next/link';
import { cn } from '@/lib/utils';

type BrandLogoProps = {
  href?: string;
  className?: string;
  compact?: boolean;
};

export default function BrandLogo({
  href = '/',
  className,
  compact = false,
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg',
        className
      )}
    >
      <span className='flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform duration-200 group-hover:scale-[1.03]'>
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='size-5'
          aria-hidden='true'
        >
          <path
            d='M14.5 5.5v8.25a3.75 3.75 0 0 1-7.5 0V13'
            stroke='currentColor'
            strokeWidth='2.4'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
          <path
            d='M11.5 8.5 15 5l3.5 3.5'
            stroke='currentColor'
            strokeWidth='2.2'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </span>
      {!compact && (
        <span className='flex flex-col leading-none'>
          <span className='text-xl font-bold tracking-tight text-foreground'>
            Jobly
          </span>
          <span className='text-[11px] font-medium text-muted-foreground'>
            Asystent rekrutacji
          </span>
        </span>
      )}
    </Link>
  );
}
