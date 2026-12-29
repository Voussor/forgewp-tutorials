interface FeatureCardProps {
  title: string;
  text: string;
}

export function FeatureCard({ title, text }: FeatureCardProps) {
  return (
    <div className='rounded-md border border-stone-700 p-4 light:border-stone-300'>
      <h2 className='font-heading font-bold text-brand'>{title}</h2>
      <p className='mt-1 text-sm text-stone-400 light:text-stone-600'>{text}</p>
    </div>
  );
}
