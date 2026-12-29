import type { ReactNode } from 'react';
import { Separator } from '@/components/ui/separator';

interface AboutRowProps {
  title: string;
  children: ReactNode;
}

export function AboutRow({ title, children }: AboutRowProps) {
  return (
    <div>
      <Separator />
      <div className='grid gap-2 py-7 sm:grid-cols-[1fr_2fr] sm:gap-6'>
        <h3 className='text-muted-foreground'>{title}</h3>
        <p className='text-xl leading-snug tracking-tight'>{children}</p>
      </div>
    </div>
  );
}
