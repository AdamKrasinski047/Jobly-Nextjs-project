import { JobType } from '@/utils/types';
import { MapPin, Briefcase, CalendarDays, RadioTower } from 'lucide-react';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from './ui/separator';
import { buttonVariants } from './ui/button';
import { Badge } from './ui/badge';
import JobInfo from './JobInfo';
import DeleteJobBtn from './DeleteJobBtn';

function JobCard({ job }: { job: JobType }) {
  const date = new Date(job.createdAt).toLocaleDateString();
  return (
    <Card className='bg-muted hover:shadow-md transition-shadow duration-300'>
      {/* Dodane px-8 dla bocznego światła i pt-8 dla górnego */}
      <CardHeader className='px-8 pt-8 pb-4'>
        <CardTitle className='text-xl tracking-wide'>{job.position}</CardTitle>
        <CardDescription className='text-base'>{job.company}</CardDescription>
      </CardHeader>
      
      <Separator className='bg-primary/20' />
      
      {/* Dodane px-8 i zamiana mt-6 na py-6 (padding w osi Y) */}
      <CardContent className='px-8 py-6 grid grid-cols-2 gap-y-6 gap-x-4'>
        <JobInfo icon={<Briefcase />} text={job.mode} />
        <JobInfo icon={<MapPin />} text={job.location} />
        <JobInfo icon={<CalendarDays />} text={date} />
        <Badge className='w-32 justify-center text-sm py-1'>
          <JobInfo
            icon={<RadioTower className='w-4 h-4' />}
            text={job.status}
          />
        </Badge>
      </CardContent>
      
      {/* Dodane px-8 i pb-8 dla proporcjonalnego zamknięcia karty dołem */}
      <CardFooter className='px-8 pb-8 pt-2 flex gap-4'>
<Link 
  href={`/jobs/${job.id}`} 
  className={`${buttonVariants({ size: 'sm' })} px-6 rounded-full`}
>
  edit
</Link>
        <DeleteJobBtn id={job.id} />
      </CardFooter>
    </Card>
  );
}
export default JobCard;