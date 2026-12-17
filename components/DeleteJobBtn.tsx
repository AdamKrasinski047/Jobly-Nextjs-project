'use client';

import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteJobAction } from '@/utils/actions';
import { toast } from 'sonner';
import { Loader2, Trash2 } from 'lucide-react';

type DeleteJobBtnProps = {
  id: string;
  compact?: boolean;
  onDeleted?: () => void;
};

function DeleteJobBtn({ id, compact = false, onDeleted }: DeleteJobBtnProps) {
  const queryClient = useQueryClient();
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!confirming) return;
    const timer = window.setTimeout(() => setConfirming(false), 4000);
    return () => window.clearTimeout(timer);
  }, [confirming]);

  const { mutate, isPending } = useMutation({
    mutationFn: (targetId: string) => deleteJobAction(targetId),
    onSuccess: (data) => {
      if (!data) {
        toast.error('Nie udało się usunąć aplikacji.');
        setConfirming(false);
        return;
      }
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['charts'] });
      toast.success('Aplikacja została usunięta.');
      setConfirming(false);
      onDeleted?.();
    },
    onError: () => {
      toast.error('Wystąpił błąd podczas usuwania aplikacji.');
      setConfirming(false);
    },
  });

  if (confirming) {
    return (
      <div className='inline-flex items-center gap-1.5'>
        <Button
          id={`confirm-delete-job-${id}`}
          type='button'
          variant='destructive'
          size='sm'
          disabled={isPending}
          onClick={() => mutate(id)}
          className='h-8 px-3 font-semibold'
        >
          {isPending ? (
            <>
              <Loader2 className='size-3.5 animate-spin' />
              Usuwanie...
            </>
          ) : (
            'Potwierdź'
          )}
        </Button>
        <Button
          type='button'
          variant='ghost'
          size='sm'
          disabled={isPending}
          onClick={() => setConfirming(false)}
          className='h-8 px-2.5 text-muted-foreground'
        >
          Anuluj
        </Button>
      </div>
    );
  }

  return (
    <Button
      id={`delete-job-${id}`}
      type='button'
      variant='destructive'
      size='sm'
      disabled={isPending}
      onClick={() => setConfirming(true)}
      className={compact ? 'size-8 p-0' : 'h-8 px-3 gap-1.5'}
      title='Usuń aplikację'
    >
      <Trash2 className='size-3.5' />
      {!compact && <span>Usuń</span>}
    </Button>
  );
}

export default DeleteJobBtn;