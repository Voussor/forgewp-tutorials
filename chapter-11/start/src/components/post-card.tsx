import {
  useWpTitle,
  useWpPermalink,
  useWpExcerpt,
  useWpDate,
  useWpCustomField,
  WpIcon,
  WpImage,
  WpLink,
} from '@forgewp/react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function PostCard() {
  const title = useWpTitle();
  const link = useWpPermalink();
  const excerpt = useWpExcerpt();
  const date = useWpDate();
  const readTime = useWpCustomField('read_time');

  return (
    <Card className='group relative'>
      <CardContent className='aspect-[6/5] overflow-hidden bg-muted'>
        <WpImage
          field='featuredImage'
          size='large'
          className='size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]'
        />
      </CardContent>
      <CardHeader className='gap-1'>
        <CardTitle className='text-xl leading-snug tracking-tight'>
          <WpLink
            href={link}
            className='after:absolute after:inset-0'
          >
            {title}
          </WpLink>
        </CardTitle>
        <CardDescription className='text-base'>{excerpt}</CardDescription>
        <CardDescription className='text-base'>
          {date}
          {readTime && <span>, {readTime} min read</span>}
        </CardDescription>
        <CardAction>
          <WpIcon
            name='arrow-up-right'
            className='size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1'
          />
        </CardAction>
      </CardHeader>
    </Card>
  );
}
