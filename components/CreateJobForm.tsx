'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { Loader2, PlusCircle } from 'lucide-react';

import {
  JobStatus,
  JobMode,
  JOB_STATUS_LABELS,
  JOB_MODE_LABELS,
  createAndEditJobSchema,
  CreateAndEditJobType,
} from '@/utils/types';

import { Button, buttonVariants } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { CustomFormField, CustomFormSelect } from './FormComponents';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createJobAction } from '@/utils/actions';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const statusOptions = Object.values(JobStatus).map((value) => ({
  value,
  label: JOB_STATUS_LABELS[value],
}));

const modeOptions = Object.values(JobMode).map((value) => ({
  value,
  label: JOB_MODE_LABELS[value],
}));

function CreateJobForm() {
  const form = useForm<CreateAndEditJobType>({
    resolver: zodResolver(createAndEditJobSchema),
    defaultValues: {
      position: '',
      company: '',
      location: '',
      status: JobStatus.Pending,
      mode: JobMode.FullTime,
    },
  });

  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: (values: CreateAndEditJobType) => createJobAction(values),
    onSuccess: (data) => {
      if (!data) {
        toast.error('Nie udało się zapisać aplikacji. Sprawdź poprawność danych.');
        return;
      }
      toast.success('Dodano nową aplikację do listy.');
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['charts'] });
      router.push('/jobs');
    },
    onError: () => {
      toast.error('Wystąpił nieoczekiwany błąd podczas zapisu.');
    },
  });

  function onSubmit(values: CreateAndEditJobType) {
    mutate(values);
  }

  return (
    <div className='max-w-3xl mx-auto'>
      <div className='mb-6'>
        <h1 className='text-2xl sm:text-3xl font-bold tracking-tight'>
          Dodaj nową aplikację
        </h1>
        <p className='text-sm text-muted-foreground mt-1'>
          Zapisz szczegóły wysłanego CV, aby śledzić kolejne etapy rekrutacji.
        </p>
      </div>

      <Form {...form}>
        <form
          id='create-job-form'
          onSubmit={form.handleSubmit(onSubmit)}
          className='rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs space-y-6'
        >
          <div className='grid gap-5 sm:grid-cols-2'>
            <div className='sm:col-span-2'>
              <CustomFormField
                name='position'
                control={form.control}
                labelText='Stanowisko'
                placeholder='np. Frontend Developer (Next.js / React)'
              />
            </div>

            <CustomFormField
              name='company'
              control={form.control}
              labelText='Firma'
              placeholder='np. Cloud Solutions'
            />

            <CustomFormField
              name='location'
              control={form.control}
              labelText='Lokalizacja'
              placeholder='np. Zdalnie, Warszawa, Poznań'
            />

            <CustomFormSelect
              name='status'
              control={form.control}
              labelText='Aktualny status'
              options={statusOptions}
            />

            <CustomFormSelect
              name='mode'
              control={form.control}
              labelText='Tryb współpracy'
              options={modeOptions}
            />
          </div>

          <div className='flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-4 border-t border-border'>
            <Link
              href='/jobs'
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'h-10 px-5'
              )}
            >
              Anuluj
            </Link>
            <Button
              id='create-job-submit-btn'
              type='submit'
              size='lg'
              className='h-10 px-6 gap-2 font-semibold'
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className='size-4 animate-spin' />
                  Zapisywanie...
                </>
              ) : (
                <>
                  <PlusCircle className='size-4' />
                  Zapisz aplikację
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

export default CreateJobForm;