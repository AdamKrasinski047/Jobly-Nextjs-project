import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AlignLeft } from 'lucide-react';
import { buttonVariants } from './ui/button';
import links from '@/utils/links';
import Link from 'next/link';

function DropdownLinks() {
  return (
    <DropdownMenu>
      {/* Zamiast zagnieżdżać <Button>, wstrzykujemy warianty bezpośrednio do triggera.
        Wyrenderuje się jeden, prawidłowy tag <button>.
      */}
      <DropdownMenuTrigger
        className={`lg:hidden ${buttonVariants({ variant: 'outline', size: 'icon' })}`}
      >
        <AlignLeft />
        <span className='sr-only'>Toggle links</span>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent
        className='w-52 lg:hidden'
        align='start'
        sideOffset={25}
      >
        {links.map((link) => {
          return (
            <DropdownMenuItem key={link.href}>
              <Link href={link.href} className='flex items-center gap-x-2 w-full'>
                {link.icon} <span className='capitalize'>{link.label}</span>
              </Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default DropdownLinks;