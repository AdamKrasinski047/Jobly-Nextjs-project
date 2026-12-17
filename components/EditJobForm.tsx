'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { ArrowLeft, CalendarDays, Loader2, Save } from 'lucide-react';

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
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { getSingleJobAction, updateJobAction } from '@/utils/actions';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import DeleteJobBtn from './DeleteJobBtn';
import { cn } from '@/lib/utils';

const statusOptions = Object.values(JobStatus).map((value) => ({
  value,
  label: JOB_STATUS_LABELS[value],
}));

const modeOptions = Object.values(JobMode).map((value) => ({
  value,
  label: JOB_MODE_LABELS[value],
}));

function EditJobForm({ jobId }: { jobId: string }) {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { data } = useQuery({
    queryKey: ['job', jobId],
    queryFn: () => getSingleJobAction(jobId),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (values: CreateAndEditJobType) =>
      updateJobAction(jobId, values),
    onSuccess: (updated) => {
      if (!updated) {
        toast.error('Nie udało się zaktualizować aplikacji.');
        return;
      }
      toast.success('Zapisano zmiany w aplikacji.');
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      queryClient.invalidateQueries({ queryKey: ['job', jobId] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['charts'] });
      router.push('/jobs');
    },
    onError: () => {
      toast.error('Wystąpił nieoczekiwany błąd podczas aktualizacji.');
    },
  });

  const form = useForm<CreateAndEditJobType>({
    resolver: zodResolver(createAndEditJobSchema),
    defaultValues: {
      position: data?.position || '',
      company: data?.company || '',
      location: data?.location || '',
      status: (data?.status as JobStatus) || JobStatus.Pending,
      mode: (data?.mode as JobMode) || JobMode.FullTime,
    },
    values: data
      ? {
          position: data.position,
          company: data.company,
          location: data.location,
          status: Object.values(JobStatus).includes(data.status as JobStatus)
            ? (data.status as JobStatus)
            : JobStatus.Pending,
          mode: Object.values(JobMode).includes(data.mode as JobMode)
            ? (data.mode as JobMode)
            : JobMode.FullTime,
        }
      : undefined,
  });

  function onSubmit(values: CreateAndEditJobType) {
    mutate(values);
  }

  const formattedCreatedAt = data?.createdAt
    ? new Date(data.createdAt).toLocaleDateString('pl-PL', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null;

  return (
    <div className='max-w-3xl mx-auto'>
      <div className='mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
        <div>
          <Link
            href='/jobs'
            className='inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground mb-2 transition-colors'
          >
            <ArrowLeft className='size-3.5' />
            Powrót do listy aplikacji
          </Link>
          <h1 className='text-2xl sm:text-3xl font-bold tracking-tight'>
            Edycja aplikacji
          </h1>
          {formattedCreatedAt && (
            <p className='text-xs text-muted-foreground mt-1 inline-flex items-center gap-1.5'>
              <CalendarDays className='size-3.5' />
              Dodano: {formattedCreatedAt}
            </p>
          )}
        </div>
      </div>

      <Form {...form}>
        <form
          id='edit-job-form'
          onSubmit={form.handleSubmit(onSubmit)}
          className='rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs space-y-6'
        >
          <div className='grid gap-5 sm:grid-cols-2'>
            <div className='sm:col-span-2'>
              <CustomFormField
                name='position'
                control={form.control}
                labelText='Stanowisko'
                placeholder='np. Frontend Developer'
              />
            </div>

            <CustomFormField
              name='company'
              control={form.control}
              labelText='Firma'
              placeholder='np. Software House'
            />

            <CustomFormField
              name='location'
              control={form.control}
              labelText='Lokalizacja'
              placeholder='np. Zdalnie / Poznań'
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

          <div className='flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-border'>
            <DeleteJobBtn
              id={jobId}
              onDeleted={() => router.push('/jobs')}
            />

            <div className='flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3'>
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
                id='edit-job-submit-btn'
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
                    <Save className='size-4' />
                    Zapisz zmiany
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}

export default EditJobForm;