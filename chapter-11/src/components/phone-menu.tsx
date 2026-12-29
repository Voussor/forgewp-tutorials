import { WpIcon, WpMenu } from '@forgewp/react';
import { Button } from '@/components/ui/button';

export function PhoneMenu() {
  return (
    <div className='justify-self-end md:hidden'>
      <Button
        variant='ghost'
        size='icon'
        popoverTarget='phone-menu'
        aria-label='Open menu'
        className='-mr-2'
      >
        <WpIcon
          name='menu'
          className='size-6'
        />
      </Button>

      <div
        id='phone-menu'
        popover='auto'
        className='phone-menu bg-background text-foreground'
      >
        <Button
          variant='ghost'
          size='icon'
          popoverTarget='phone-menu'
          popoverTargetAction='hide'
          aria-label='Close menu'
          className='absolute top-4 right-3'
        >
          <WpIcon
            name='x'
            className='size-6'
          />
        </Button>
        <WpMenu
          location='primary'
          ariaLabel='Phone menu'
          className='flex min-h-full flex-col justify-center gap-5 px-5 py-20'
          linkClassName='font-heading text-5xl font-semibold tracking-[-0.04em]'
        />
      </div>
    </div>
  );
}
