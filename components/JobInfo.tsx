import { cn } from '@/lib/utils';

type JobInfoProps = {
  icon: React.ReactNode;
  text: string;
  className?: string;
};

function JobInfo({ icon, text, className }: JobInfoProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 text-sm text-muted-foreground min-w-0',
        className
      )}
    >
      <span className='shrink-0 text-muted-foreground/80 [&_svg]:size-4'>
        {icon}
      </span>
      <span className='truncate'>{text}</span>
    </div>
  );
}

export default JobInfo;