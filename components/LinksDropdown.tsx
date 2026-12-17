'use client';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Menu } from 'lucide-react';
import { buttonVariants } from './ui/button';
import links from '@/utils/links';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

function LinksDropdown() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        id='mobile-nav-trigger'
        className={cn(
          buttonVariants({ variant: 'outline', size: 'icon' }),
          'lg:hidden size-9'
        )}
      >
        <Menu className='size-4' />
        <span className='sr-only'>Otwórz menu nawigacji</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className='w-56 lg:hidden p-1.5'
        align='start'
        sideOffset={10}
      >
        {links.map((link) => {
          const isActive =
            pathname === link.href ||
            (link.href === '/jobs' && pathname.startsWith('/jobs/'));
          return (
            <DropdownMenuItem
              key={link.href}
              className={cn(
                'rounded-lg p-0',
                isActive && 'bg-primary/10 text-primary font-semibold'
              )}
              onClick={() => setOpen(false)}
            >
              <Link
                href={link.href}
                className='flex items-center gap-2.5 w-full px-2.5 py-2'
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default LinksDropdown;