'use client';
import Logo from '../assets/logo.svg';
import links from '@/utils/links';
import Image from 'next/image';
import Link from 'next/link';
import { buttonVariants } from './ui/button';
import { usePathname } from 'next/navigation';

function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className='py-4 px-8 bg-muted h-full'>
      <Image src={Logo} alt='logo' className='mx-auto' />
      <div className='flex flex-col mt-20 gap-y-4'>
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={buttonVariants({
                variant: isActive ? 'default' : 'link',
                className: 'flex items-center gap-x-2 justify-start'
              })}
            >
              {link.icon} <span className='capitalize'>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
export default Sidebar;