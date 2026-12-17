import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { PropsWithChildren } from 'react';
import { isClerkConfigured, isDatabaseConfigured } from '@/utils/env';

function DashboardLayout({ children }: PropsWithChildren) {
  const clerkEnabled = isClerkConfigured();
  const dbEnabled = isDatabaseConfigured();

  return (
    <div className='min-h-screen grid lg:grid-cols-[260px_1fr] bg-background'>
      <div className='hidden lg:block border-r border-sidebar-border bg-sidebar lg:sticky lg:top-0 lg:h-screen'>
        <Sidebar />
      </div>

      <div className='flex flex-col min-w-0'>
        <Navbar clerkEnabled={clerkEnabled} dbEnabled={dbEnabled} />
        <main className='flex-1 py-8 px-4 sm:px-8 lg:px-10 max-w-7xl w-full mx-auto'>
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;