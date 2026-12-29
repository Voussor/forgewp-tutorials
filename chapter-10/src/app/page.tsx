import { Hydrate, WpImage, WpQueryLoop } from '@forgewp/react';
import { FeatureCard } from '../components/feature-card';
import { ThemeHotkey } from '../components/theme-hotkey';
import { PostCard } from '@/components/post-card';
import heroPhoto from '../assets/hero.jpg';

const features = [
  { icon: 'blocks', title: 'Components', text: 'Small pieces you can reuse.' },
  {
    icon: 'sliders-horizontal',
    title: 'Props',
    text: 'Different content each time.',
  },
  { icon: 'globe', title: 'WordPress', text: 'Exported as a normal theme.' },
];

export default function HomePage() {
  return (
    <div className='min-h-screen bg-[#0f1117] px-5 py-20 light:bg-[#f6f5f3]'>
      {/* Press "d" to switch between dark and light */}
      <Hydrate
        id='theme-hotkey'
        trigger='load'
      >
        <ThemeHotkey />
      </Hydrate>

      <div className='mx-auto max-w-5xl'>
        <section>
          <div className='grid items-center gap-10 sm:grid-cols-2'>
            <div>
              <h1 className='font-heading text-5xl font-bold text-stone-100 light:text-slate-950'>
                My first ForgeWP theme.
              </h1>
              <p className='mt-4 max-w-xl text-lg text-stone-400 light:text-stone-600'>
                Notes on building WordPress themes with React.
              </p>
            </div>
            <WpImage
              src={heroPhoto}
              alt='A laptop, a notebook and a cup of coffee on a wooden desk'
              priority
              className='rounded-md'
            />
          </div>
          <div className='mt-10 grid gap-4 sm:grid-cols-3'>
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                text={feature.text}
              />
            ))}
          </div>
        </section>

        <section className='mt-20'>
          <h2 className='font-heading text-3xl font-bold text-stone-100 light:text-slate-950'>
            Latest posts
          </h2>
          <div className='mt-6 grid gap-4 sm:grid-cols-3'>
            <WpQueryLoop
              postType='post'
              postsPerPage={3}
              orderby='date'
            >
              <PostCard />
            </WpQueryLoop>
          </div>
        </section>
      </div>
    </div>
  );
}
