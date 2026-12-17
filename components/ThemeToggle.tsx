'use client';

import { Check, Laptop, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { buttonVariants } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        id='theme-toggle-btn'
        className={cn(
          buttonVariants({ variant: 'outline', size: 'icon' }),
          'relative size-9'
        )}
      >
        <Sun className='size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
        <Moon className='absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
        <span className='sr-only'>Zmień motyw kolorystyczny</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align='end' className='w-40 p-1.5'>
        <DropdownMenuItem
          onClick={() => setTheme('light')}
          className='flex items-center justify-between gap-2 px-2.5 py-1.5 cursor-pointer'
        >
          <span className='flex items-center gap-2'>
            <Sun className='size-4' />
            Jasny
          </span>
          {theme === 'light' && <Check className='size-3.5 text-primary' />}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme('dark')}
          className='flex items-center justify-between gap-2 px-2.5 py-1.5 cursor-pointer'
        >
          <span className='flex items-center gap-2'>
            <Moon className='size-4' />
            Ciemny
          </span>
          {theme === 'dark' && <Check className='size-3.5 text-primary' />}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme('system')}
          className='flex items-center justify-between gap-2 px-2.5 py-1.5 cursor-pointer'
        >
          <span className='flex items-center gap-2'>
            <Laptop className='size-4' />
            Systemowy
          </span>
          {theme === 'system' && <Check className='size-3.5 text-primary' />}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}