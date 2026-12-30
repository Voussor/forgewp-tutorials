import { WpImage, WpQueryLoop, useWpMeta } from '@forgewp/react';
import { defaults } from '../../cms/editables/front-page';
import { AboutRow } from '../components/about-row';
import { FeatureCard } from '../components/feature-card';
import { PhotoStrip } from '../components/photo-strip';
import { PostCard } from '@/components/post-card';
import bridge from '../assets/bridge.jpg';
import desk from '../assets/desk.jpg';
import hangers from '../assets/hangers.jpg';
import tools from '../assets/tools.jpg';

const features = [
  {
    icon: 'blocks',
    title: 'Components',
    text: 'Small pieces you can reuse.',
    photo: tools,
  },
  {
    icon: 'sliders-horizontal',
    title: 'Props',
    text: 'Different content each time.',
    photo: hangers,
  },
  {
    icon: 'globe',
    title: 'WordPress',
    text: 'Exported as a normal theme.',
    photo: bridge,
  },
];

export default function HomePage() {
  const heroTitle = useWpMeta('hero_title', defaults.hero_title);
  const heroText = useWpMeta('hero_text', defaults.hero_text);

  return (
    <div className='pb-20'>
      <section className='flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-12 overflow-hidden'>
        <div className='flex grow flex-col items-center justify-center px-5 pt-12 text-center'>
          <h1 className='font-heading text-[clamp(3.5rem,10.5vw,12rem)] leading-[0.92] font-semibold tracking-[-0.04em]'>
            {heroTitle}
          </h1>
          <p className='mt-6 text-lg tracking-tight sm:text-xl'>
            {heroText}
          </p>
        </div>
        <PhotoStrip />
      </section>

      <section className='px-5 pt-32 sm:px-10 sm:pt-48'>
        <h2 className='font-heading text-5xl font-semibold tracking-[-0.04em] sm:text-7xl'>
          Latest posts
        </h2>
        <div className='mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] gap-x-5 gap-y-14'>
          <WpQueryLoop
            postType='post'
            postsPerPage={4}
            orderby='date'
          >
            <PostCard />
          </WpQueryLoop>
        </div>
      </section>

      <section className='px-5 pt-32 sm:px-10 sm:pt-48'>
        <h2 className='font-heading text-5xl font-semibold tracking-[-0.04em] sm:text-7xl'>
          How it works
        </h2>
        <div className='mt-10 grid gap-3 md:grid-cols-3'>
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              text={feature.text}
            >
              <WpImage
                src={feature.photo}
                alt=''
                className='size-full object-cover'
              />
            </FeatureCard>
          ))}
        </div>
      </section>

      <section className='grid gap-12 px-5 pt-32 sm:px-10 sm:pt-48 lg:grid-cols-[5fr_3fr] lg:gap-20'>
        <div>
          <h2 className='font-heading text-5xl font-semibold tracking-[-0.04em] sm:text-7xl'>
            About this site
          </h2>
          <div className='mt-14'>
            <AboutRow title='What it is'>
              A blog, and the theme it runs on. I am building both from an empty
              folder.
            </AboutRow>
            <AboutRow title='How it is made'>
              React components and Tailwind CSS, exported as a normal WordPress
              theme with ForgeWP.
            </AboutRow>
            <AboutRow title='Who it is for'>
              Anyone who wants to make their own WordPress theme and understand
              every file in it.
            </AboutRow>
          </div>
        </div>
        <WpImage
          src={desk}
          alt='White chairs around a wooden table by a window'
          className='aspect-[4/5] w-full object-cover'
        />
      </section>
    </div>
  );
}
