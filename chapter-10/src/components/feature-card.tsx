import { WpIcon } from '@forgewp/react';

interface FeatureCardProps {
  icon: string;
  title: string;
  text: string;
}

export function FeatureCard({ icon, title, text }: FeatureCardProps) {
  return (
    <div className='rounded-md border border-stone-700 p-4 light:border-stone-300'>
      <WpIcon
        name={icon}
        className='size-6 text-brand'
      />
      <h2 className='mt-3 font-heading font-bold text-brand'>{title}</h2>
      <p className='mt-1 text-sm text-stone-400 light:text-stone-600'>{text}</p>
    </div>
  );
}
