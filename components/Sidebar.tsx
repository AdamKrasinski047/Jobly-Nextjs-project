'use client';

import links from '@/utils/links';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandLogo from './BrandLogo';
import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className='flex flex-col justify-between h-full p-5 bg-sidebar text-sidebar-foreground'>
      <div>
        <div className='px-2 py-1.5'>
          <BrandLogo href='/' />
        </div>

        <div className='mt-8'>
          <p className='px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground'>
            Nawigacja
          </p>
          <nav className='flex flex-col gap-1.5' aria-label='Menu główne'>
            {links.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href === '/jobs' && pathname.startsWith('/jobs/'));
              return (
                <Link
                  key={link.href}
                  id={`sidebar-link-${link.href.replace('/', '')}`}
                  href={link.href}
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-xs'
                      : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  )}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className='rounded-xl border border-border bg-muted/50 p-4 text-xs space-y-1.5'>
        <div className='flex items-center gap-1.5 font-semibold text-foreground'>
          <Sparkles className='size-3.5 text-primary' />
          <span>Wskazówka</span>
        </div>
        <p className='text-muted-foreground leading-relaxed'>
          Status każdej aplikacji możesz zmienić bezpośrednio na liście ofert jednym kliknięciem.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;