'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

type ButtonContainerProps = {
  currentPage: number;
  totalPages: number;
};

type ButtonProps = {
  page: number;
  activeClass: boolean;
};

function ButtonContainer({ currentPage, totalPages }: ButtonContainerProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (page <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(page));
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  const addPageButton = ({ page, activeClass }: ButtonProps) => {
    return (
      <Button
        key={`page-${page}`}
        id={`pagination-page-${page}`}
        size='icon'
        variant={activeClass ? 'default' : 'outline'}
        onClick={() => handlePageChange(page)}
        className='size-9 font-medium'
        aria-current={activeClass ? 'page' : undefined}
      >
        {page}
      </Button>
    );
  };

  const renderPageButtons = () => {
    const pageButtons: React.ReactNode[] = [];

    pageButtons.push(
      addPageButton({ page: 1, activeClass: currentPage === 1 })
    );

    if (currentPage > 3) {
      pageButtons.push(
        <span
          key='dots-start'
          className='inline-flex size-9 items-center justify-center text-sm text-muted-foreground select-none'
          aria-hidden='true'
        >
          …
        </span>
      );
    }

    if (currentPage !== 1 && currentPage !== 2) {
      pageButtons.push(
        addPageButton({
          page: currentPage - 1,
          activeClass: false,
        })
      );
    }

    if (currentPage !== 1 && currentPage !== totalPages) {
      pageButtons.push(
        addPageButton({
          page: currentPage,
          activeClass: true,
        })
      );
    }

    if (currentPage !== totalPages && currentPage !== totalPages - 1) {
      pageButtons.push(
        addPageButton({
          page: currentPage + 1,
          activeClass: false,
        })
      );
    }

    if (currentPage < totalPages - 2) {
      pageButtons.push(
        <span
          key='dots-end'
          className='inline-flex size-9 items-center justify-center text-sm text-muted-foreground select-none'
          aria-hidden='true'
        >
          …
        </span>
      );
    }

    if (totalPages > 1) {
      pageButtons.push(
        addPageButton({
          page: totalPages,
          activeClass: currentPage === totalPages,
        })
      );
    }

    return pageButtons;
  };

  return (
    <nav
      className='flex flex-wrap items-center gap-1.5'
      aria-label='Paginacja listy aplikacji'
    >
      <Button
        id='pagination-prev'
        className='h-9 px-3 gap-1'
        variant='outline'
        disabled={currentPage <= 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        <ChevronLeft className='size-4' />
        <span className='hidden sm:inline'>Poprzednia</span>
      </Button>

      {renderPageButtons()}

      <Button
        id='pagination-next'
        className='h-9 px-3 gap-1'
        variant='outline'
        disabled={currentPage >= totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        <span className='hidden sm:inline'>Następna</span>
        <ChevronRight className='size-4' />
      </Button>
    </nav>
  );
}

export default ButtonContainer;