import {
  defineEditable,
  icon,
  image,
  text,
  WpEditable,
  WpIcon,
  WpImage,
} from '@forgewp/react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import bridge from '../assets/bridge.jpg';

export const editable = defineEditable({
  photo: image({ label: 'Photo', default: { url: bridge, alt: '' } }),
  icon: icon({
    label: 'Icon',
    options: ['blocks', 'book-open', 'code', 'heart'],
    default: 'blocks',
  }),
  title: text({ label: 'Title', default: 'Card title' }),
  text: text({ label: 'Text', default: 'One short sentence.' }),
});

interface FeatureCardProps {
  photo: string | { url: string };
  icon: string;
  title: string;
  text: string;
  setAttributes?: (values: Partial<FeatureCardProps>) => void;
}

/**
 * @forgewp-block
 * title: Feature card
 * icon: format-image
 * description: A photo with a title, an icon and a short text.
 */
export function FeatureCard({
  photo,
  icon,
  title,
  text,
  setAttributes,
}: FeatureCardProps) {
  return (
    <Card className='relative aspect-[4/5] justify-between overflow-hidden p-6 text-white'>
      <CardContent className='absolute inset-0'>
        <WpImage
          src={photo}
          alt=''
          className='size-full object-cover'
        />
        <div className='absolute inset-0 bg-linear-to-b from-black/75 via-transparent to-black/75' />
      </CardContent>
      <CardHeader className='relative'>
        <CardTitle className='text-2xl tracking-tight'>
          {setAttributes ? (
            <WpEditable
              tagName='span'
              value={title}
              onChange={(value) => setAttributes({ title: value })}
            />
          ) : (
            title
          )}
        </CardTitle>
        <CardAction>
          <WpIcon
            name={icon}
            className='size-6'
          />
        </CardAction>
      </CardHeader>
      <CardDescription className='relative text-lg text-white'>
        {setAttributes ? (
          <WpEditable
            tagName='span'
            value={text}
            onChange={(value) => setAttributes({ text: value })}
          />
        ) : (
          text
        )}
      </CardDescription>
    </Card>
  );
}
