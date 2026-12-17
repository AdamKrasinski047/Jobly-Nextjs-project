import LinksDropdown from './LinksDropdown';
import { UserButton } from '@clerk/nextjs';
import ThemeToggle from './ThemeToggle';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { buttonVariants } from './ui/button';
import BrandLogo from './BrandLogo';
import { cn } from '@/lib/utils';

type NavbarProps = {
  clerkEnabled?: boolean;
  dbEnabled?: boolean;
};

function Navbar({ clerkEnabled = true, dbEnabled = true }: NavbarProps) {
  const isDemoMode = !clerkEnabled || !dbEnabled;

  return (
    <header className='sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md'>
      <nav className='h-16 px-4 sm:px-8 lg:px-10 max-w-7xl mx-auto flex items-center justify-between gap-4'>
        <div className='flex items-center gap-3'>
          <LinksDropdown />
          <div className='lg:hidden'>
            <BrandLogo href='/' compact />
          </div>
          {isDemoMode && (
            <span
              title='Skonfiguruj zmienne środowiskowe DATABASE_URL i klucze Clerk w .env.local, aby przełączyć z danych demonstracyjnych na bazę PostgreSQL.'
              className='inline-flex items-center gap-1.5 rounded-full bg-amber-500/12 px-3 py-1 text-xs font-medium text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/25'
            >
              Tryb demo
            </span>
          )}
        </div>

        <div className='flex items-center gap-2.5'>
          <Link
            id='navbar-add-job-btn'
            href='/add-job'
            className={cn(
              buttonVariants({ variant: 'default', size: 'default' }),
              'h-9 px-3.5 gap-1.5 font-medium'
            )}
          >
            <Plus className='size-4' />
            <span className='hidden sm:inline'>Dodaj aplikację</span>
            <span className='sm:hidden'>Dodaj</span>
          </Link>
          <ThemeToggle />
          {clerkEnabled && <UserButton />}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;