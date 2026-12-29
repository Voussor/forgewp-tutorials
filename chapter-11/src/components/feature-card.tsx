import type { ReactNode } from 'react';
import { WpIcon } from '@forgewp/react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface FeatureCardProps {
  icon: string;
  title: string;
  text: string;
  children: ReactNode;
}

export function FeatureCard({ icon, title, text, children }: FeatureCardProps) {
  return (
    <Card className='relative aspect-[4/5] justify-between overflow-hidden p-6 text-white'>
      <CardContent className='absolute inset-0'>
        {children}
        <div className='absolute inset-0 bg-linear-to-b from-black/75 via-transparent to-black/75' />
      </CardContent>
      <CardHeader className='relative'>
        <CardTitle className='text-2xl tracking-tight'>{title}</CardTitle>
        <CardAction>
          <WpIcon
            name={icon}
            className='size-6'
          />
        </CardAction>
      </CardHeader>
      <CardDescription className='relative text-lg text-white'>
        {text}
      </CardDescription>
    </Card>
  );
}
